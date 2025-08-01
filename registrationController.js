const Registration = require("../models/Registration");

exports.registerForEvent = async (req, res) => {
  try {
    const { eventId } = req.body;

    const registration = new Registration({
      user: req.userId,
      event: eventId,
    });

    await registration.save();
    res.json({ msg: "Successfully registered for the event" });
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};

exports.getUserRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find({ user: req.userId }).populate("event");
    res.json(registrations);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};
