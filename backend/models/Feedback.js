const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Feedback = sequelize.define('Feedback', {
  id:         { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  user_id:    { type: DataTypes.UUID, allowNull: false },
  request_id: { type: DataTypes.UUID, allowNull: false },
  rating:     { type: DataTypes.INTEGER, allowNull: false, validate: { min: 1, max: 5 } },
  comment:    { type: DataTypes.TEXT, allowNull: false }
}, { tableName: 'feedbacks', timestamps: true });

module.exports = Feedback;
