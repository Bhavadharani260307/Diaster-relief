const Assignment = require('../models/Assignment');
const Request = require('../models/Request');
const User = require('../models/User');
const { createNotification } = require('./notificationController');

const assignVolunteer = async (req, res) => {
  try {
    const { request_id, volunteer_id } = req.body;
    const volunteer = await User.findOne({ where: { id: volunteer_id, role: 'volunteer' } });
    if (!volunteer) return res.status(400).json({ message: 'Volunteer not found' });

    const request = await Request.findByPk(request_id);
    if (!request) return res.status(404).json({ message: 'Request not found' });

    const [assignment] = await Assignment.upsert({ request_id, volunteer_id, status: 'Assigned' });
    await request.update({ assignedVolunteer: volunteer_id, status: 'Assigned' });

    await createNotification({
      user_id: volunteer_id,
      message: `You have been assigned to request ${request_id}.`,
      type: 'alert'
    });

    return res.status(201).json(assignment);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to assign volunteer', error: err.message });
  }
};

const getAssignments = async (req, res) => {
  try {
    const where = req.user.role === 'volunteer' ? { volunteer_id: req.user.id } : {};
    const assignments = await Assignment.findAll({ where, order: [['createdAt', 'DESC']] });
    return res.json(assignments);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch assignments', error: err.message });
  }
};

const updateAssignmentStatus = async (req, res) => {
  try {
    const assignment = await Assignment.findByPk(req.params.id);
    if (!assignment) return res.status(404).json({ message: 'Assignment not found' });

    if (req.user.role === 'volunteer' && assignment.volunteer_id !== req.user.id)
      return res.status(403).json({ message: 'Not allowed for this assignment' });

    await assignment.update({ status: req.body.status });

    if (req.body.status === 'Completed') {
      const linkedRequest = await Request.findByPk(assignment.request_id);
      if (linkedRequest) {
        await linkedRequest.update({ status: 'Completed' });
        await createNotification({
          user_id: linkedRequest.userId,
          message: 'Your request has been completed.',
          type: 'approval'
        });
      }
    }

    return res.json(assignment);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to update assignment', error: err.message });
  }
};

module.exports = { assignVolunteer, getAssignments, updateAssignmentStatus };
