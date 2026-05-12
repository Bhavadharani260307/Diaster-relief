const Feedback = require('../models/Feedback');
const Request = require('../models/Request');

const createFeedback = async (req, res) => {
  try {
    const request = await Request.findByPk(req.body.request_id);
    if (!request) return res.status(404).json({ message: 'Request not found' });
    if (request.userId !== req.user.id)
      return res.status(403).json({ message: 'Cannot add feedback for this request' });
    if (request.status !== 'Completed')
      return res.status(400).json({ message: 'Feedback is allowed after completion only' });

    const feedback = await Feedback.create({
      request_id: req.body.request_id,
      rating: req.body.rating,
      comment: req.body.comment || req.body.feedback,
      user_id: req.user.id
    });
    return res.status(201).json(feedback);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to submit feedback', error: err.message });
  }
};

const getFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.findAll({ order: [['createdAt', 'DESC']] });
    return res.json(feedback);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch feedback', error: err.message });
  }
};

module.exports = { createFeedback, getFeedback };
