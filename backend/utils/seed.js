const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Scheme = require('../models/Scheme');

dotenv.config({ path: './.env' });

const sampleSchemes = [
  {
    name: "Pradhan Mantri Awas Yojana (PMAY-U)",
    description: "Housing for All (Urban) mission for providing affordable housing to urban poor.",
    eligibilityRules: { maxSalary: 600000 },
    benefitAmount: "Interest subsidy up to ₹2.67 Lakhs",
    state: "central",
    category: "housing",
    requiredDocuments: ["Aadhar", "Income Proof"],
    applyLink: "https://pmaymis.gov.in/",
    budgetYear: "2024-2025",
    isNew: false
  },
  {
    name: "Startup India Seed Fund Scheme",
    description: "Financial assistance to startups for proof of concept, prototype development, product trials, market entry, and commercialization.",
    eligibilityRules: { occupation: ["business", "startup", "other"] },
    benefitAmount: "Up to ₹50 Lakhs",
    state: "central",
    category: "startup",
    requiredDocuments: ["DPIIT Recognition", "Pitch Deck"],
    applyLink: "https://www.startupindia.gov.in/",
    budgetYear: "2024-2025",
    isNew: false
  },
  {
    name: "New Education Policy Tech Grant",
    description: "Special budget allocation for students pursuing higher education in Tech fields.",
    eligibilityRules: { occupation: "student", maxAge: 25 },
    benefitAmount: "₹50,000 one-time grant",
    state: "central",
    category: "education",
    requiredDocuments: ["College ID", "Aadhar"],
    applyLink: "https://education.gov.in/",
    budgetYear: "2024-2025",
    isNewScheme: true
  },
  {
    name: "Pradhan Mantri Mudra Yojana",
    description: "Loans up to 10 lakhs to the non-corporate, non-farm small/micro enterprises.",
    eligibilityRules: { occupation: "business" },
    benefitAmount: "Up to ₹10 Lakhs loan",
    state: "central",
    category: "business",
    requiredDocuments: ["Business Plan", "KYC"],
    applyLink: "https://www.mudra.org.in/",
    budgetYear: "2023-2024",
    isNewScheme: false
  },
  {
    name: "PM-Kisan Samman Nidhi",
    description: "Financial benefit of Rs. 6000/- per year to all landholding farmers' families.",
    eligibilityRules: { occupation: "farmer" },
    benefitAmount: "₹6,000 per year",
    state: "central",
    category: "agriculture",
    requiredDocuments: ["Land Ownership", "Bank Details"],
    applyLink: "https://pmkisan.gov.in/",
    budgetYear: "2024-2025",
    isNewScheme: false
  }
];

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/budget_analyzer')
  .then(async () => {
  console.log('Connected to DB for seeding');
  await Scheme.deleteMany();
  await Scheme.insertMany(sampleSchemes);
  console.log('Schemes Seeded successfully!');
  process.exit();
}).catch((err) => {
  console.error(err);
  process.exit(1);
});
