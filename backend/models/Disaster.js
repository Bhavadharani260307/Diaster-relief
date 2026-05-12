const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Disaster = sequelize.define('Disaster', {
  id:          { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  title:       { type: DataTypes.STRING, allowNull: false },
  location:    { type: DataTypes.STRING, allowNull: false },
  type:        { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: false },
  reportedBy:  { type: DataTypes.UUID, allowNull: false }
}, { tableName: 'disasters', timestamps: true });

module.exports = Disaster;
