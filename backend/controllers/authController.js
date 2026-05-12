const jwt = require('jsonwebtoken');
const User = require('../models/User');

const createToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET || 'dev_secret', { expiresIn: '7d' });

const register = async (req, res) => {
  try {
    const { name, email, phone, password, role, district, location, latitude, longitude } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ message: 'Name, email and password are required' });

    const existing = await User.findOne({ where: { email } });
    if (existing) return res.status(400).json({ message: 'Email already registered' });

    const profileImage = req.file ? `/uploads/${req.file.filename}` : null;
    const user = await User.create({
      name, email, phone, password,
      role: role || 'user', district, location,
      latitude: latitude ? Number(latitude) : null,
      longitude: longitude ? Number(longitude) : null,
      profileImage
    });

    return res.status(201).json({
      token: createToken(user.id),
      user: { id: user.id, name: user.name, email: user.email, role: user.role, district: user.district, location: user.location, profileImage: user.profileImage }
    });
  } catch (err) {
    return res.status(500).json({ message: 'Registration failed', error: err.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const ok = await user.matchPassword(password);
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' });

    return res.json({
      token: createToken(user.id),
      user: { id: user.id, name: user.name, email: user.email, role: user.role, district: user.district, location: user.location, profileImage: user.profileImage }
    });
  } catch (err) {
    return res.status(500).json({ message: 'Login failed', error: err.message });
  }
};

module.exports = { register, login };
