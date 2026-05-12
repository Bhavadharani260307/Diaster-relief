const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Request = sequelize.define('Request', {
  id:               { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  userId:           { type: DataTypes.UUID, allowNull: false },
  disasterType:     { type: DataTypes.ENUM('Flood','Cyclone','Earthquake','Fire','Landslide','Storm','Medical','Other'), allowNull: false },
  description:      { type: DataTypes.TEXT, allowNull: false },
  priority:         { type: DataTypes.ENUM('Urgent','Normal'), defaultValue: 'Normal' },
  location:         { type: DataTypes.STRING, allowNull: false },
  district:         { type: DataTypes.STRING },
  state:            { type: DataTypes.STRING },
  latitude:         { type: DataTypes.FLOAT },
  longitude:        { type: DataTypes.FLOAT },
  image:            { type: DataTypes.STRING },
  status:           { type: DataTypes.ENUM('Pending','Assigned','In Progress','Completed'), defaultValue: 'Pending' },
  assignedVolunteer:{ type: DataTypes.UUID },
  trackId:          { type: DataTypes.STRING, unique: true }
}, { tableName: 'requests', timestamps: true });

Request.beforeCreate((req) => {
  req.trackId = 'DRR-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5).toUpperCase();
});

module.exports = Request;
