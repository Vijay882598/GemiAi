// gemini.js
// import { GoogleGenerativeAI } from '@google/generative-ai';
// import dotenv from 'dotenv';
// dotenv.config();

// const ai = new GoogleGenerativeAI(process.env.API_KEY);
// const model = ai.getGenerativeModel({ model: "gemini-pro" });

// export async function callGeminiApi(prompt, options = {}) {
//   const config = {
//     temperature: options.temperature ?? 0.7,
//     maxOutputTokens: options.maxOutputTokens ?? 2048,
//   };
//   const result = await model.generateContent(prompt, config);
//   return (await result.response).text();
// }
