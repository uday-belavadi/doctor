const contactController = async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;
    // In production, send email here via nodemailer
    console.log('Contact form submission:', { name, email, phone, message });
    res.json({ success: true, message: 'Your message has been received. We will get back to you within 24 hours.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { contactController };
