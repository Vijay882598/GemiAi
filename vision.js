// vision.js
// import { GoogleGenerativeAI } from '@google/generative-ai';
// import fs from 'fs';
// import dotenv from 'dotenv';
// dotenv.config();

// const ai = new GoogleGenerativeAI(process.env.API_KEY);
// const model = ai.getGenerativeModel({ model: "gemini-pro-vision" });

// export async function analyzeImage(filePath) {
//   const image = fs.readFileSync(filePath);
//   const base64 = image.toString('base64');

//   const prompt = [
//     { text: "What’s happening in this image?" },
//     { inlineData: { mimeType: "image/jpeg", data: base64 } }
//   ];
  
//   const result = await model.generateContent({ contents: [{ role: "user", parts: prompt }] });
//   return result.response.text();
// }
