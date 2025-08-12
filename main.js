// index.js
const { GoogleGenAI } = require('@google/genai');
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
require('dotenv').config();

const app = express();
app.use(bodyParser.json());
app.use(cors({
  origin:"*"
}));
// const apiKey = process.env.API_KEY;
// if (!apiKey) {
//     console.error("Please set API_KEY in your .env file");
//     process.exit(1);
// }

// const ai = new GoogleGenAI({ apiKey });

// async function main() {
//     const response = await ai.models.generateContent({
//         model: 'gemini-2.5-flash',
//         contents: 'Explain Vijay Name character limit 50Characters',
//     });
//     console.log(response.text);
// }

// main();


const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
app.post("/gemini", async (req, res) => {
  try {
    const { prompt } = req.body; // text from client body

    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    res.json({ output: response.text });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

const PORT = 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
