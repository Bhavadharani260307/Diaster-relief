require('dotenv').config();
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  { host: process.env.DB_HOST, port: process.env.DB_PORT, dialect: 'postgres', logging: false }
);

const tables = ['users','volunteers','requests','disasters','resources','allocations','assignments','notifications','feedbacks'];

sequelize.authenticate()
  .then(async () => {
    console.log('\nPostgreSQL connected!\n');
    for (const t of tables) {
      const [rows] = await sequelize.query('SELECT COUNT(*) FROM "' + t + '"');
      console.log('  ' + t + ': ' + rows[0].count + ' rows');
    }
  })
  .catch(err => console.error('Connection failed:', err.message));
