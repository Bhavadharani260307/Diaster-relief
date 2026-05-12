const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const { LOCATIONS } = require('../constants/locations');

const Resource = sequelize.define('Resource', {
  id:       { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  name:     { type: DataTypes.STRING, allowNull: false },
  category: { type: DataTypes.ENUM('food','water','medicine','clothes','other'), allowNull: false },
  quantity: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
  location: { type: DataTypes.STRING, allowNull: false },
  status:   { type: DataTypes.ENUM('available','limited','depleted'), defaultValue: 'available' }
}, { tableName: 'resources', timestamps: true });

module.exports = Resource;
