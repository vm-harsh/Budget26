const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Scheme = require('./models/Scheme');

dotenv.config();

const schemes = [
  // Manufacturing & Industry
  {
    name: 'Biopharma SHAKTI',
    description: 'A ₹10,000 Cr scheme supporting health tech and biopharma businesses.',
    eligibilityRules: { occupation: ['business', 'other'] },
    benefitAmount: '₹10,000 Cr fund access',
    category: 'health',
    budgetYear: '2026-2027',
    isNewScheme: true,
  },
  {
    name: 'Semiconductor Mission 2.0',
    description: 'Supports domestic electronics and semiconductor manufacturing.',
    eligibilityRules: { occupation: 'business' },
    benefitAmount: 'Subsidies and PLI benefits',
    category: 'startup',
    budgetYear: '2026-2027',
    isNewScheme: true,
  },
  {
    name: 'Electronics Manufacturing PLI',
    description: 'A ₹40,000 Cr production linked incentive scheme for electronics manufacturers.',
    eligibilityRules: { occupation: 'business' },
    benefitAmount: 'PLI from ₹40,000 Cr pool',
    category: 'startup',
    budgetYear: '2026-2027',
    isNewScheme: true,
  },
  
  // Textile & MSME
  {
    name: 'SME Growth Fund',
    description: 'A ₹10,000 Cr fund dedicated to small businesses and MSMEs for capacity building.',
    eligibilityRules: { occupation: 'business' },
    benefitAmount: 'Credit and funding support',
    category: 'startup',
    budgetYear: '2026-2027',
    isNewScheme: true,
  },
  {
    name: 'Self-Reliant India Fund',
    description: '₹2,000 Cr fund to boost domestic manufacturing and self-reliance.',
    eligibilityRules: { occupation: 'business' },
    benefitAmount: 'Financial support',
    category: 'startup',
    budgetYear: '2026-2027',
    isNewScheme: true,
  },

  // Employment + Skill
  {
    name: 'Allied Health Professionals Training',
    description: 'Training program for 100,000 allied health professionals and 1.5 lakh caregivers.',
    eligibilityRules: { occupation: ['student', 'job', 'other'] },
    benefitAmount: 'Subsidized certification & job placement',
    category: 'education',
    budgetYear: '2026-2027',
    isNewScheme: true,
  },
  {
    name: 'AVGC Sector Employment Drive',
    description: 'Initiative to create 2M jobs by 2030 in the Animation, Visual Effects, Gaming, and Comics sector.',
    eligibilityRules: { occupation: ['student', 'job'] },
    benefitAmount: 'Skill training & job opportunities',
    category: 'education',
    budgetYear: '2026-2027',
    isNewScheme: true,
  },

  // Farmers & Rural Schemes
  {
    name: 'Bharat-VISTAAR',
    description: 'AI-based agriculture tool to aid farmers with crop prediction, soil health, and market linkages.',
    eligibilityRules: { occupation: 'farmer' },
    benefitAmount: 'Free AI assistant access',
    category: 'agriculture',
    budgetYear: '2026-2027',
    isNewScheme: true,
  },
  
  // Women
  {
    name: 'SHE-Marts',
    description: 'Initiative to promote women entrepreneurship with dedicated retail spaces.',
    eligibilityRules: { gender: 'Female' },
    benefitAmount: 'Subsidized retail space',
    category: 'startup',
    budgetYear: '2026-2027',
    isNewScheme: true,
  },

  // Direct Tax & IT Sector
  {
    name: 'Safe Harbour Benefit',
    description: 'New 15.5% safe harbour rate for IT sector and related services.',
    eligibilityRules: { occupation: ['job', 'business'] },
    benefitAmount: 'Reduced tax liability (15.5%)',
    category: 'tax',
    budgetYear: '2026-2027',
    isNewScheme: true,
  },
  {
    name: 'New Income Tax Act 2025',
    description: 'Revised slabs and exemptions, return filing extended till March.',
    eligibilityRules: { }, 
    benefitAmount: 'Updated Tax Slabs',
    category: 'tax',
    budgetYear: '2026-2027',
    isNewScheme: true,
  }
];

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/budget_analyzer')
  .then(async () => {
    console.log('Connected to MongoDB');
    
    // Clear existing
    await Scheme.deleteMany({});
    console.log('Cleared existing schemes');
    
    // Insert new
    await Scheme.insertMany(schemes);
    console.log('Inserted budget 2026-27 schemes');
    
    mongoose.disconnect();
    console.log('Disconnected');
  })
  .catch((err) => {
    console.error('Error connecting to DB', err);
  });
