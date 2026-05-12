const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Assignment = sequelize.define('Assignment', {
  id:           { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  request_id:   { type: DataTypes.UUID, allowNull: false },
  volunteer_id: { type: DataTypes.UUID, allowNull: false },
  status:       { type: DataTypes.ENUM('Assigned','In Progress','Completed'), defaultValue: 'Assigned' }
}, { tableName: 'assignments', timestamps: true });

module.exports = Assignment;
