const Admin = require('../models/Admin');
const Service = require('../models/Service');

const seedAdmin = async () => {
  try {
    const username = process.env.ADMIN_USERNAME || 'prakash';
    const email = process.env.ADMIN_EMAIL || 'prakash@gmail.com';
    const password = process.env.ADMIN_PASSWORD || 'Prakash@123';
    const existing = await Admin.findOne({ $or: [{ username }, { email }] });

    if (!existing) {
      await Admin.create({ username, email, password });
      console.log(`Admin account created (email: ${email})`);
    } else if (!existing.email) {
      existing.email = email;
      await existing.save();
    }
  } catch (err) {
    console.error('Seed admin error:', err.message);
  }
};

const seedServices = async () => {
  try {
    const count = await Service.countDocuments();
    if (count === 0) {
      const services = [
        { name: 'General Consultation', icon: 'stethoscope', description: 'Comprehensive health evaluation and treatment for common illnesses.', fee: 300, order: 1 },
        { name: 'Full Body Health Checkup', icon: 'activity', description: 'Complete health screening with blood tests, ECG, and physical exam.', fee: 1500, order: 2 },
        { name: 'Diabetes Care', icon: 'droplets', description: 'Expert management of Type 1 & 2 diabetes with diet counselling.', fee: 500, order: 3 },
        { name: 'Heart Checkup', icon: 'heart', description: 'Cardiac risk assessment, ECG, and blood pressure monitoring.', fee: 800, order: 4 },
        { name: 'Child Care', icon: 'baby', description: 'Paediatric consultations, growth monitoring, and health guidance.', fee: 400, order: 5 },
        { name: 'Vaccination', icon: 'shield', description: 'All standard adult and child vaccinations with proper records.', fee: 200, order: 6 },
        { name: 'Emergency Consultation', icon: 'zap', description: 'Urgent care and immediate medical attention for emergencies.', fee: 600, order: 7 },
        { name: 'Online Consultation', icon: 'video', description: 'Convenient video/phone consultations from the comfort of your home.', fee: 250, order: 8 },
      ];
      await Service.insertMany(services);
      console.log('Default services seeded');
    }
  } catch (err) {
    console.error('Seed services error:', err.message);
  }
};

module.exports = { seedAdmin, seedServices };
