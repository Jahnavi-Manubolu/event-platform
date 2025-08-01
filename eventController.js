const Event = require("../models/Event");

exports.createEvent = async (req, res) => {
  try {
    const { title, description, date, location } = req.body;
    const event = new Event({
      title,
      description,
      date,
      location,
      createdBy: req.userId,
    });
    await event.save();
    res.json({ msg: "Event created successfully", event });
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};

exports.getEvents = async (req, res) => {
  try {
    const events = await Event.find();
    res.json(events);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};
