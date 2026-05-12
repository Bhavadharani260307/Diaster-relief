const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Allocation = sequelize.define('Allocation', {
  id:           { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  request_id:   { type: DataTypes.UUID, allowNull: false },
  allocated_by: { type: DataTypes.UUID, allowNull: false },
  quantity:     { type: DataTypes.INTEGER, allowNull: false }
}, { tableName: 'allocations', timestamps: true });

module.exports = Allocation;
