const { Op } = require('sequelize');
const Notification = require('../models/Notification');
const User = require('../models/User');

const createNotification = async ({ user_id, message, type }) => {
  if (!user_id || !message || !type) return;
  try {
    await Notification.create({ user_id, message, type });
  } catch (err) {
    console.error('Notification create error:', err.message);
  }
};

const getNotifications = async (req, res) => {
  try {
    const where = req.user.role === 'admin' ? {} : { user_id: req.user.id };
    const notifications = await Notification.findAll({ where, order: [['createdAt', 'DESC']], limit: 50 });
    return res.json(notifications);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch notifications', error: err.message });
  }
};

const getNotificationsByUser = async (req, res) => {
  try {
    if (req.user.role !== 'admin' && req.user.id !== req.params.id)
      return res.status(403).json({ message: 'Forbidden' });
    const notifications = await Notification.findAll({
      where: { user_id: req.params.id }, order: [['createdAt', 'DESC']], limit: 50
    });
    return res.json(notifications);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch notifications', error: err.message });
  }
};

const markAsRead = async (req, res) => {
  try {
    const notification = await Notification.findOne({ where: { id: req.params.id, user_id: req.user.id } });
    if (!notification) return res.status(404).json({ message: 'Notification not found' });
    await notification.update({ isRead: true });
    return res.json(notification);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to mark notification', error: err.message });
  }
};

module.exports = { createNotification, getNotifications, getNotificationsByUser, markAsRead };
