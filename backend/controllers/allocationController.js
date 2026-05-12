const Allocation = require('../models/Allocation');
const Request = require('../models/Request');
const Resource = require('../models/Resource');
const User = require('../models/User');
const { createNotification } = require('./notificationController');

const allocateResource = async (req, res) => {
  try {
    const { request_id, quantity } = req.body;
    const request = await Request.findByPk(request_id);
    if (!request) return res.status(404).json({ message: 'Request not found' });
    if (request.status !== 'Pending')
      return res.status(400).json({ message: 'Only pending requests can be allocated' });

    const allocation = await Allocation.create({
      request_id, allocated_by: req.user.id, quantity: Number(quantity)
    });

    await request.update({ status: 'Assigned' });

    await createNotification({
      user_id: request.userId,
      message: `Resource allocation approved with quantity ${quantity}.`,
      type: 'approval'
    });

    const admins = await User.findAll({ where: { role: 'admin' }, attributes: ['id'] });
    await Promise.all(admins.map(admin =>
      createNotification({ user_id: admin.id, message: `Resource allocated for request ${request_id}.`, type: 'alert' })
    ));

    return res.status(201).json(allocation);
  } catch (err) {
    return res.status(500).json({ message: 'Allocation failed', error: err.message });
  }
};

const getAllocations = async (req, res) => {
  try {
    const allocations = await Allocation.findAll({ order: [['createdAt', 'DESC']] });
    return res.json(allocations);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch allocations', error: err.message });
  }
};

module.exports = { allocateResource, getAllocations };
