const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
  'diaster_relief',
  'diaster_relief_user',
  '3LDFRzTcEU9KIcAhNMYtUxJPOLCgqczh',
  {
    host: 'dpg-d81lao83kofs73fehu00-a.oregon-postgres.render.com',
    port: 5432,
    dialect: 'postgres',
    protocol: 'postgres',
    logging: false,
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false
      }
    },
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  }
);

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('PostgreSQL connected');

    await sequelize.sync({ alter: true });
    console.log('All tables synced');
  } catch (err) {
    console.error('PostgreSQL connection failed:', err.message);
    process.exit(1);
  }
};

module.exports = { sequelize, connectDB };