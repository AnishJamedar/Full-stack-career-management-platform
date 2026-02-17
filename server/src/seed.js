import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import connectDB from './config/db.js';
import User from './models/User.js';
import Application from './models/Application.js';
import { sampleApplications } from './utils/sampleApplications.js';

dotenv.config();

const run = async () => {
  try {
    await connectDB();
    await Promise.all([User.deleteMany({}), Application.deleteMany({})]);

    const adminPassword = process.env.SEED_ADMIN_PASSWORD || 'Admin123!';
    const admin = await User.create({
      name: 'Demo Admin',
      email: 'admin@example.com',
      password: await bcrypt.hash(adminPassword, 10),
      role: 'admin',
    });

    await Application.insertMany(sampleApplications);

    console.log('Seed completed');
    console.log(`Admin login -> ${admin.email} / ${adminPassword}`);
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

run();
