const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const Scheme = require('../models/Scheme');

const budget26Schemes = [
  {
    name: 'Biopharma SHAKTI',
    description: 'Government scheme to boost biopharma manufacturing in India. Supports pharmaceutical companies and healthcare manufacturing startups.',
    eligibilityRules: { category: 'general', occupation: 'business' },
    benefitAmount: '₹10,000 Crore sector fund',
    category: 'health',
    budgetYear: '2026-2027',
    isNewScheme: true,
    applyLink: 'https://www.india.gov.in',
  },
  {
    name: 'SME Growth Fund',
    description: 'Special fund to help small and medium businesses grow, access credit, and expand operations.',
    eligibilityRules: { maxSalary: 1500000, occupation: 'business' },
    benefitAmount: '₹10,000 Crore fund access',
    category: 'startup',
    budgetYear: '2026-2027',
    isNewScheme: true,
    applyLink: 'https://msme.gov.in',
  },
  {
    name: 'Self-Reliant India Fund (MSME)',
    description: 'Provides equity funding support to micro, small and medium enterprises to scale up production.',
    eligibilityRules: { maxSalary: 800000, occupation: 'business' },
    benefitAmount: '₹2,000 Crore fund',
    category: 'startup',
    budgetYear: '2026-2027',
    isNewScheme: true,
    applyLink: 'https://msme.gov.in',
  },
  {
    name: 'Bharat-VISTAAR',
    description: 'AI-powered farming assistant to help farmers with crop planning, weather data, and market prices.',
    eligibilityRules: { occupation: 'farmer' },
    benefitAmount: 'Free AI tool access + advisory',
    category: 'agriculture',
    budgetYear: '2026-2027',
    isNewScheme: true,
    applyLink: 'https://agricoop.nic.in',
  },
  {
    name: 'Allied Health Professional Jobs Scheme',
    description: 'Government initiative to train and employ 1 lakh allied health professionals including nurses, lab technicians, and caregivers.',
    eligibilityRules: { maxAge: 35, category: 'general' },
    benefitAmount: 'Job placement + ₹1.5 lakh trainees',
    category: 'health',
    budgetYear: '2026-2027',
    isNewScheme: true,
    applyLink: 'https://nhm.gov.in',
  },
  {
    name: 'SHE-Marts',
    description: 'Women entrepreneurship scheme providing market access, training, and financial support to women-led businesses.',
    eligibilityRules: { gender: 'female', maxSalary: 600000 },
    benefitAmount: 'Market access + financial support',
    category: 'startup',
    budgetYear: '2026-2027',
    isNewScheme: true,
    applyLink: 'https://wcd.nic.in',
  },
  {
    name: 'AVGC Sector Jobs (Animation & Gaming)',
    description: 'Government push for Animation, Visual Effects, Gaming and Comics sector to create 2 million jobs by 2030.',
    eligibilityRules: { maxAge: 30, category: 'general' },
    benefitAmount: '2 million jobs by 2030',
    category: 'other',
    budgetYear: '2026-2027',
    isNewScheme: true,
    applyLink: 'https://mib.gov.in',
  },
  {
    name: 'IT Safe Harbour Tax Benefit',
    description: 'Software and IT companies with turnover under ₹2,000 Cr get safe harbour transfer pricing at 15.5%, reducing tax compliance burden.',
    eligibilityRules: { occupation: 'software engineer', maxSalary: 5000000 },
    benefitAmount: 'Safe harbour rate 15.5% + data center tax holiday till 2047',
    category: 'tax',
    budgetYear: '2026-2027',
    isNewScheme: true,
    applyLink: 'https://incometaxindia.gov.in',
  },
  {
    name: 'TCS Reduction on Education & Medical',
    description: 'Tax Collected at Source reduced from 5% to 2% on education and medical foreign remittances, helping students studying abroad.',
    eligibilityRules: { maxAge: 30, category: 'general' },
    benefitAmount: 'TCS reduced to 2% (saves 3% on remittance)',
    category: 'education',
    budgetYear: '2026-2027',
    isNewScheme: true,
    applyLink: 'https://incometaxindia.gov.in',
  },
  {
    name: 'City Economic Regions – Tier 2/3 Development',
    description: 'Development of City Economic Regions in Tier 2 and Tier 3 cities with ₹5,000 Cr each for urban infrastructure, jobs, and services.',
    eligibilityRules: { category: 'general' },
    benefitAmount: '₹5,000 Crore per city region',
    category: 'other',
    budgetYear: '2026-2027',
    isNewScheme: true,
    applyLink: 'https://mohua.gov.in',
  },
  {
    name: 'Cocoa & Cashew Mission',
    description: 'Special mission to promote cultivation and export of cocoa and cashew for farmers in coastal and southern states.',
    eligibilityRules: { occupation: 'farmer' },
    benefitAmount: 'Subsidies + market linkage support',
    category: 'agriculture',
    budgetYear: '2026-2027',
    isNewScheme: true,
    applyLink: 'https://agricoop.nic.in',
  },
  {
    name: 'NIMHANS-2 Mental Health Institute',
    description: 'Setting up a new national mental health institute on the NIMHANS model to expand mental healthcare in India.',
    eligibilityRules: { category: 'general' },
    benefitAmount: 'Subsidized mental healthcare',
    category: 'health',
    budgetYear: '2026-2027',
    isNewScheme: true,
    applyLink: 'https://mohfw.gov.in',
  },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB connected');

    // Remove old Budget 2026 entries to avoid duplicates
    await Scheme.deleteMany({ budgetYear: '2026-2027' });
    console.log('🗑️ Old Budget 2026 schemes removed');

    await Scheme.insertMany(budget26Schemes);
    console.log(`🌱 Successfully seeded ${budget26Schemes.length} Budget 2026 schemes!`);

    await mongoose.disconnect();
    console.log('👋 Disconnected from MongoDB');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    process.exit(1);
  }
};

seed();
