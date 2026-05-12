const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Volunteer = sequelize.define('Volunteer', {
  id:              { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  volunteerName:   { type: DataTypes.STRING, allowNull: false },
  phone:           { type: DataTypes.STRING },
  availability:    { type: DataTypes.BOOLEAN, defaultValue: true },
  resources:       { type: DataTypes.ARRAY(DataTypes.STRING), defaultValue: [] },
  currentLocation: { type: DataTypes.STRING }
}, { tableName: 'volunteers', timestamps: true });

module.exports = Volunteer;
