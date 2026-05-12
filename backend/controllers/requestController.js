const Request = require('../models/Request');
const User = require('../models/User');
const { createNotification } = require('./notificationController');

const createRequest = async (req, res) => {
  try {
    const { disasterType, description, priority, location, district, state, latitude, longitude } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : req.body.image;

    const request = await Request.create({
      userId: req.user.id, disasterType, description,
      priority: priority || 'Normal', location, district, state,
      latitude: latitude ? Number(latitude) : null,
      longitude: longitude ? Number(longitude) : null,
      image
    });

    const admins = await User.findAll({ where: { role: 'admin' }, attributes: ['id'] });
    await Promise.all(admins.map(admin =>
      createNotification({ user_id: admin.id, message: `New ${request.priority} request at ${request.location}.`, type: 'request' })
    ));

    return res.status(201).json(request);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to create request', error: err.message });
  }
};

const getRequests = async (req, res) => {
  try {
    const where = {};
    if (req.user.role === 'user') where.userId = req.user.id;
    else if (req.user.role === 'volunteer') where.assignedVolunteer = req.user.id;

    const requests = await Request.findAll({
      where, order: [['createdAt', 'DESC']],
      include: [
        { model: User, as: 'requester', attributes: ['id', 'name', 'email', 'district', 'location'] },
        { model: User, as: 'assignedUser', attributes: ['id', 'name', 'email'] }
      ]
    });
    return res.json(requests);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch requests', error: err.message });
  }
};

const getAllRequests = async (req, res) => {
  try {
    const requests = await Request.findAll({
      order: [['createdAt', 'DESC']],
      include: [
        { model: User, as: 'requester', attributes: ['id', 'name', 'email', 'district', 'location'] },
        { model: User, as: 'assignedUser', attributes: ['id', 'name', 'email'] }
      ]
    });
    return res.json(requests);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch all requests', error: err.message });
  }
};

const getUserRequests = async (req, res) => {
  try {
    if (req.user.role !== 'admin' && req.user.id !== req.params.id)
      return res.status(403).json({ message: 'Forbidden' });
    const requests = await Request.findAll({
      where: { userId: req.params.id }, order: [['createdAt', 'DESC']],
      include: [{ model: User, as: 'assignedUser', attributes: ['id', 'name', 'email'] }]
    });
    return res.json(requests);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch user requests', error: err.message });
  }
};

const updateRequestStatus = async (req, res) => {
  try {
    const request = await Request.findByPk(req.params.id);
    if (!request) return res.status(404).json({ message: 'Request not found' });

    const { status, assignedVolunteerId } = req.body;

    if (assignedVolunteerId && req.user.role === 'admin') {
      await request.update({ assignedVolunteer: assignedVolunteerId, status: 'Assigned' });
    }

    if (status) {
      if (req.user.role === 'volunteer' && request.assignedVolunteer !== req.user.id)
        return res.status(403).json({ message: 'Not allowed to update this request' });
      await request.update({ status });
    }

    await createNotification({
      user_id: request.userId,
      message: `Your request ${request.trackId} is now ${request.status}.`,
      type: 'approval'
    });

    return res.json(request);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to update request', error: err.message });
  }
};

module.exports = { createRequest, getRequests, getAllRequests, getUserRequests, updateRequestStatus };
