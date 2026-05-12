const { Op } = require('sequelize');
const Disaster = require('../models/Disaster');

const createDisaster = async (req, res) => {
  try {
    const disaster = await Disaster.create({ ...req.body, reportedBy: req.user.id });
    return res.status(201).json(disaster);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to create disaster', error: err.message });
  }
};

const getDisasters = async (req, res) => {
  try {
    const { search, type, location } = req.query;
    const where = {};
    if (type) where.type = type;
    if (location) where.location = { [Op.iLike]: `%${location}%` };
    if (search) where[Op.or] = [
      { title: { [Op.iLike]: `%${search}%` } },
      { description: { [Op.iLike]: `%${search}%` } }
    ];

    const disasters = await Disaster.findAll({ where, order: [['createdAt', 'DESC']] });
    return res.json(disasters);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch disasters', error: err.message });
  }
};

module.exports = { createDisaster, getDisasters };
