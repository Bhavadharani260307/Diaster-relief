const Disaster = require("../models/Disaster");
const Resource = require("../models/Resource");
const Request = require("../models/Request");
const Assignment = require("../models/Assignment");
const Notification = require("../models/Notification");

const getStats = async (req, res) => {
  try {
    const [disasters, resources, requests, pendingRequests, assignments, unreadNotifications] = await Promise.all([
      Disaster.countDocuments(),
      Resource.countDocuments(),
      Request.countDocuments(),
      Request.countDocuments({ status: "Pending" }),
      Assignment.countDocuments(),
      Notification.countDocuments({ user_id: req.user._id, isRead: false }),
    ]);

    return res.json({ disasters, resources, requests, pendingRequests, assignments, unreadNotifications });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch dashboard stats", error: error.message });
  }
};

module.exports = { getStats };
