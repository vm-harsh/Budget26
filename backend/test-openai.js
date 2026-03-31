const { OpenAI } = require('openai');
const dotenv = require('dotenv');
dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function test() {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{role: "user", content: "hello"}],
      max_tokens: 5,
    });
    console.log("SUCCESS:", response.choices[0].message.content);
  } catch (err) {
    console.error("ERROR MESSAGE:", err.message);
    if (err.response) {
      console.error("RESPONSE STATUS:", err.response.status);
      console.error("RESPONSE DATA:", err.response.data);
    }
  }
}
test();
