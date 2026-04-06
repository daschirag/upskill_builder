const mongoose = require('mongoose');
const Badge = require('../models/Badge');
require('dotenv').config();

const badges = [
  { name: 'JS Beginner',   skill: 'JavaScript', icon: '⚡', tier: 'Bronze', requiredScore: 70, description: 'Passed JavaScript assessment' },
  { name: 'JS Developer',  skill: 'JavaScript', icon: '⚡', tier: 'Silver', requiredScore: 80, description: 'Scored 80%+ in JavaScript' },
  { name: 'JS Expert',     skill: 'JavaScript', icon: '⚡', tier: 'Gold',   requiredScore: 90, description: 'Scored 90%+ in JavaScript' },
  { name: 'React Starter', skill: 'React', icon: '⚛️', tier: 'Bronze', requiredScore: 70, description: 'Passed React assessment' },
  { name: 'React Dev',     skill: 'React', icon: '⚛️', tier: 'Silver', requiredScore: 80, description: 'Scored 80%+ in React' },
  { name: 'React Master',  skill: 'React', icon: '⚛️', tier: 'Gold',   requiredScore: 90, description: 'Scored 90%+ in React' },
  { name: 'Node Beginner', skill: 'Node.js', icon: '🟢', tier: 'Bronze', requiredScore: 70, description: 'Passed Node.js assessment' },
  { name: 'Node Dev',      skill: 'Node.js', icon: '🟢', tier: 'Silver', requiredScore: 80, description: 'Scored 80%+ in Node.js' },
  { name: 'Node Expert',   skill: 'Node.js', icon: '🟢', tier: 'Gold',   requiredScore: 90, description: 'Scored 90%+ in Node.js' },
  { name: 'Mongo Starter', skill: 'MongoDB', icon: '🍃', tier: 'Bronze', requiredScore: 70, description: 'Passed MongoDB assessment' },
  { name: 'Mongo Dev',     skill: 'MongoDB', icon: '🍃', tier: 'Silver', requiredScore: 80, description: 'Scored 80%+ in MongoDB' },
  { name: 'Mongo Expert',  skill: 'MongoDB', icon: '🍃', tier: 'Gold',   requiredScore: 90, description: 'Scored 90%+ in MongoDB' },
  { name: 'CSS Beginner',  skill: 'CSS', icon: '🎨', tier: 'Bronze', requiredScore: 70, description: 'Passed CSS assessment' },
  { name: 'CSS Dev',       skill: 'CSS', icon: '🎨', tier: 'Silver', requiredScore: 80, description: 'Scored 80%+ in CSS' },
  { name: 'CSS Expert',    skill: 'CSS', icon: '🎨', tier: 'Gold',   requiredScore: 90, description: 'Scored 90%+ in CSS' },
];

const seedBadges = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');
    await Badge.deleteMany({});
    await Badge.insertMany(badges);
    console.log('✅ 15 badges seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    process.exit(1);
  }
};

seedBadges();
