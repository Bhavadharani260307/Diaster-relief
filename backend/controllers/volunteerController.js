const Resource = require('../models/Resource');
const Volunteer = require('../models/Volunteer');

const addVolunteerResource = async (req, res) => {
  try {
    const { name, category, quantity, location } = req.body;
    if (!name || !category || !quantity || !location)
      return res.status(400).json({ message: 'Name, category, quantity and location are required' });

    const resource = await Resource.create({
      name, category, quantity: Number(quantity), location,
      status: Number(quantity) > 0 ? 'available' : 'depleted'
    });

    let vol = await Volunteer.findOne({ where: { volunteerName: req.user.name } });
    if (vol) {
      const resources = vol.resources || [];
      if (!resources.includes(name)) resources.push(name);
      await vol.update({ resources, currentLocation: location });
    } else {
      await Volunteer.create({
        volunteerName: req.user.name, phone: req.user.phone,
        availability: true, currentLocation: location, resources: [name]
      });
    }

    return res.status(201).json(resource);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to add volunteer resource', error: err.message });
  }
};

module.exports = { addVolunteerResource };
