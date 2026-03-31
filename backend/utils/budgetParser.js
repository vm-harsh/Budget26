const { GoogleGenAI } = require('@google/genai');
const dotenv = require('dotenv');
dotenv.config();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

/**
 * Decodes budget impact for a user using only Budget 2026 data
 * @param {Object} user
 * @param {Array} eligibleSchemes
 * @param {String} lang
 */
const decodeBudgetImpact = async (user, eligibleSchemes, lang = 'en') => {
  const prompt = `You are an AI Budget Assistant for India's Budget 2026.
Analyze the budget impact for this user profile and explain in simple, clear language.

USER PROFILE:
- Name: ${user.name}
- Age: ${user.age}
- Occupation: ${user.occupation}
- Salary: ₹${user.salary}
- Category: ${user.category}
- Location: ${user.city}, ${user.state}

ELIGIBLE SCHEMES (from database):
${eligibleSchemes.length > 0
  ? eligibleSchemes.map(s => `- ${s.name} (Benefit: ${s.benefitAmount}): ${s.description}`).join('\n')
  : '- No specific matched schemes yet.'}

BUDGET 2026 KEY FACTS:
- GDP Growth: ~7% | Fiscal Deficit: 4.3% (down from 4.9%)
- Total Expenditure: ₹53.5 lakh crore
- SME Growth Fund: ₹10,000 Cr | Biopharma SHAKTI: ₹10,000 Cr
- Electronics Manufacturing: ₹40,000 Cr | CCUS Energy: ₹20,000 Cr
- Bharat-VISTAAR: AI farming assistant
- IT Safe Harbour: 15.5% | Data center tax holiday till 2047
- TCS on Education/Medical reduced to 2%
- Import duty on personal items reduced 20% → 10%
- Focus areas: Jobs, Manufacturing, AI/Tech, Infrastructure

RULES:
- Keep it to 2-3 paragraphs max
- Use simple English
- Only use the data above — do NOT invent numbers or schemes
- Personalize based on the user's occupation and salary
${lang === 'hi' ? '- IMPORTANT: Generate the ENTIRE response in Hindi language.' : ''}`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      config: {
        maxOutputTokens: 500,
        temperature: 0.3,
      },
    });

    return response.text.trim();
  } catch (error) {
    console.error('Gemini Budget Parser Error:', error.message);
    if (error?.status === 401 || error?.status === 403) {
      return 'Invalid Gemini API key. Please update your .env file with a valid GEMINI_API_KEY.';
    }
    if (error?.status === 429) {
      return 'Gemini API quota exceeded. Please check your usage limits.';
    }
    return 'Unable to generate AI budget analysis at this time. Please check your eligible schemes below.';
  }
};

module.exports = { decodeBudgetImpact };
