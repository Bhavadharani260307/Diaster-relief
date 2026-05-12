const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const bcrypt = require('bcryptjs');

const User = sequelize.define('User', {
  id:           { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  name:         { type: DataTypes.STRING, allowNull: false },
  email:        { type: DataTypes.STRING, allowNull: false, unique: true },
  phone:        { type: DataTypes.STRING },
  password:     { type: DataTypes.STRING, allowNull: false },
  role:         { type: DataTypes.ENUM('admin', 'volunteer', 'user'), defaultValue: 'user' },
  district:     { type: DataTypes.STRING },
  location:     { type: DataTypes.STRING },
  latitude:     { type: DataTypes.FLOAT },
  longitude:    { type: DataTypes.FLOAT },
  profileImage: { type: DataTypes.STRING }
}, { tableName: 'users', timestamps: true });

User.beforeCreate(async (user) => {
  user.password = await bcrypt.hash(user.password, 12);
});

User.prototype.matchPassword = async function (entered) {
  return bcrypt.compare(entered, this.password);
};

module.exports = User;
