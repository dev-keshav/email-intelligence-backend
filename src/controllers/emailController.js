const emailService = require('../services/emailService');

exports.validateEmail = async (req, res) => {
  try {
    const { email } = req.body;

    const result = await emailService.validate(email);

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};