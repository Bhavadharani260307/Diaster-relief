const User = require('../models/User');

const getUsers = async (_req, res) => {
  try {
    const users = await User.findAll({ attributes: { exclude: ['password'] }, order: [['createdAt', 'DESC']] });
    return res.json(users);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch users', error: err.message });
  }
};

const getVolunteers = async (_req, res) => {
  try {
    const volunteers = await User.findAll({ where: { role: 'volunteer' }, attributes: { exclude: ['password'] } });
    return res.json(volunteers);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch volunteers', error: err.message });
  }
};

module.exports = { getUsers, getVolunteers };
