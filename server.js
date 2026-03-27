import express from "express";
import cors from "cors";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.post("/chat", async (req, res) => {
  try {
    const userMessage = req.body.message;

    const response = await axios.post(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent",
      {
        system_instruction: { 
          parts: [{ text: "You are the personal AI assistant for Umme Kulsum Khanum. Use this info: She is a BCA student in Bangalore (2025-2028). Skills: HTML, CSS, Programming Fundamentals, MS Office. Projects: This Portfolio website. Languages: English (Proficient), Hindi (Fluent), Kannada (Basic). Goal: Seeking internships in web development." }]
        },
        contents: [{ parts: [{ text: userMessage }] }]
      },
      {
        params: { key: process.env.GEMINI_API_KEY }
      }
    );

    const reply = response.data.candidates[0].content.parts[0].text;
    res.json({ reply });
  } catch (err) {
    console.error("Gemini API Error:", err.response ? err.response.data : err.message);
    res.status(500).json({ error: "Sorry, I am having trouble connecting to my AI brain right now." });
  }
});

app.listen(5000, () => console.log("Server running"));