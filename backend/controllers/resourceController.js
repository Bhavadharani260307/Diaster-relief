const { Op } = require('sequelize');
const Resource = require('../models/Resource');

const createResource = async (req, res) => {
  try {
    const resource = await Resource.create(req.body);
    return res.status(201).json(resource);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to add resource', error: err.message });
  }
};

const updateResource = async (req, res) => {
  try {
    const resource = await Resource.findByPk(req.params.id);
    if (!resource) return res.status(404).json({ message: 'Resource not found' });
    await resource.update(req.body);
    return res.json(resource);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to update resource', error: err.message });
  }
};

const getResources = async (req, res) => {
  try {
    const { category, location, search } = req.query;
    const where = {};
    if (category) where.category = category;
    if (location) where.location = { [Op.iLike]: `%${location}%` };
    if (search) where.name = { [Op.iLike]: `%${search}%` };

    const resources = await Resource.findAll({ where, order: [['createdAt', 'DESC']] });
    return res.json(resources);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch resources', error: err.message });
  }
};

module.exports = { createResource, updateResource, getResources };
