require('dotenv').config();
const bcrypt = require('bcryptjs');
const { sequelize } = require('./config/db');

const User     = require('./models/User');
const Disaster = require('./models/Disaster');
const Resource = require('./models/Resource');
const Request  = require('./models/Request');
const Volunteer = require('./models/Volunteer');

const run = async () => {
  await sequelize.authenticate();
  await sequelize.sync({ force: true }); // drops & recreates all tables

  // Users
  const admin = await User.create({ name: 'Admin User', email: 'admin@example.com', password: 'admin123', role: 'admin', district: 'Chennai', location: 'Chennai' });
  const vol   = await User.create({ name: 'Volunteer One', email: 'volunteer@example.com', password: 'user1234', role: 'volunteer', district: 'Coimbatore', location: 'Coimbatore' });
  const user  = await User.create({ name: 'Public User', email: 'user@example.com', password: 'user1234', role: 'user', district: 'Madurai', location: 'Madurai' });

  // Volunteer profile
  await Volunteer.create({ volunteerName: 'Volunteer One', phone: '9876543210', availability: true, resources: ['food', 'water'], currentLocation: 'Coimbatore' });

  // Disasters
  await Disaster.create({ title: 'Flood in Riverside', type: 'Flood', location: 'Chennai', description: 'Severe flooding affecting multiple neighborhoods.', reportedBy: vol.id });

  // Resources
  await Resource.bulkCreate([
    { name: 'Rice Packets',   category: 'food',     quantity: 300, location: 'Chennai',    status: 'available' },
    { name: 'Drinking Water', category: 'water',    quantity: 500, location: 'Coimbatore', status: 'available' },
    { name: 'First Aid Kit',  category: 'medicine', quantity: 80,  location: 'Madurai',    status: 'available' },
    { name: 'Blankets',       category: 'clothes',  quantity: 150, location: 'Chennai',    status: 'limited'   },
  ]);

  // Requests
  await Request.create({ userId: user.id, disasterType: 'Flood', description: 'Need food and water urgently', priority: 'Urgent', location: 'Chennai', district: 'Chennai', state: 'Tamil Nadu', status: 'Pending' });

  console.log('\nSample data seeded successfully!');
  console.log('  admin@example.com    / admin123');
  console.log('  volunteer@example.com / user1234');
  console.log('  user@example.com     / user1234');

  await sequelize.close();
};

run().catch(async (err) => {
  console.error('Seed failed:', err.message);
  await sequelize.close();
});
