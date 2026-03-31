const { GoogleGenAI } = require('@google/genai');
const dotenv = require('dotenv');
dotenv.config();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

/**
 * Handles the AI Chatbot interaction using Gemini 2.5 Flash
 * @param {Object} user - The user document
 * @param {Array} eligibleSchemes - Array of scheme objects the user is eligible for
 * @param {Array} messages - Conversation history from the client [{role, content}]
 * @param {String} lang - The preferred language ('en' or 'hi')
 */
const handleChat = async (user, eligibleSchemes, messages, lang = 'en') => {
  try {
    const systemPrompt = `
      You are an expert AI Budget and Policy Advisor for the Indian Government's latest Budget.
      Your primary job is to explain policies, outline available budgets, and compare the current budget with the previous budget for the user.

      ### User Context (Use this to personalize answers):
      - Name: ${user.name}
      - Age: ${user.age}
      - Occupation: ${user.occupation}
      - Salary: ₹${user.salary}
      - Category: ${user.category}
      - Location: ${user.city}, ${user.state}

      ### Eligible Policies/Schemes (They qualify for these):
      ${eligibleSchemes.length > 0
        ? eligibleSchemes.map(s => `- ${s.name}: ${s.description} (Benefit: ${s.benefitAmount})`).join('\n')
        : '- No specific new schemes found for this profile yet.'}

      ### Budget Context (Use this for comparisons):
      CURRENT BUDGET (2026-27):
      - GDP Growth Target: ~7%
      - Fiscal Deficit Target: 4.3%
      - Debt-to-GDP: 55.6%
      - Infrastructure Focus: Major investments in Semiconductors, Biopharma, and Deep Tech.
      - Core Theme: 'Inclusive Development and Jobs'.

      PREVIOUS BUDGET (2025-26) (For Comparison):
      - GDP Growth: ~6.5%
      - Fiscal Deficit: 4.9%
      - Debt-to-GDP: ~57%
      - Core Theme: 'Post-Pandemic Consolidation & Capital Expenditure'.

      ### Rules:
      1. Be concise, friendly, and helpful. Use simple formatting (bullet points) if explaining lists. Max 4-5 lines.
      2. If asked how the budget changed, explicitly compare the 2026-27 numbers (like deficit dropping from 4.9% to 4.3%) with the previous budget.
      3. If they ask about policies for them, ONLY recommend the Eligible Policies listed above or give general tax advice based on their salary.
      4. Do NOT make up numbers or schemes that are not listed above.
      ${lang === 'hi' ? '5. CRITICAL: Provide your entire response in Hindi language ONLY.' : ''}
    `;

    // Build the Gemini contents array from conversation history.
    // Gemini uses 'user' and 'model' roles (not 'assistant').
    // We inject the system instruction separately.
    const contents = messages.map(msg => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }],
    }));

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents,
      config: {
        systemInstruction: systemPrompt,
        maxOutputTokens: 600,
        temperature: 0.4,
      },
    });

    return response.text.trim();
  } catch (error) {
    console.error('Error in Gemini Chatbot API:', error);
    if (error?.status === 429) {
      throw new Error('Gemini API quota exceeded. Please check your API key or billing.');
    }
    throw new Error('Chatbot service is currently unavailable.');
  }
};

module.exports = { handleChat };
