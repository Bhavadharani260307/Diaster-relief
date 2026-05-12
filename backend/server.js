const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');
const fs = require('fs');
const { connectDB } = require('./config/db');

// Register all models before sync
require('./models/User');
require('./models/Volunteer');
require('./models/Request');
require('./models/Notification');
require('./models/Feedback');
require('./models/Resource');
require('./models/Disaster');
require('./models/Allocation');
require('./models/Assignment');

connectDB();

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

const uploadsPath = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsPath)) fs.mkdirSync(uploadsPath);
app.use('/uploads', express.static(uploadsPath));

app.get('/', (_, res) => res.json({ message: 'Disaster Relief API is running', db: 'PostgreSQL' }));

app.use('/api/auth',          require('./routes/authRoutes'));
app.use('/api/disasters',     require('./routes/disasterRoutes'));
app.use('/api/resources',     require('./routes/resourceRoutes'));
app.use('/api/requests',      require('./routes/requestRoutes'));
app.use('/api/allocations',   require('./routes/allocationRoutes'));
app.use('/api/feedback',      require('./routes/feedbackRoutes'));
app.use('/api/dashboard',     require('./routes/dashboardRoutes'));
app.use('/api/notifications', require('./routes/notificationRoutes'));
app.use('/api/assignments',   require('./routes/assignmentRoutes'));
app.use('/api/volunteers',    require('./routes/volunteerRoutes'));
app.use('/api/users',         require('./routes/userRoutes'));

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: err.message || 'Internal Server Error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
