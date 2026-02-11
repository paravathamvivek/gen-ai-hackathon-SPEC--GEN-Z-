const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// 🔑 PASTE YOUR OPENROUTER KEY
const API_KEY = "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";

app.post("/chat", async (req, res) => {
    try {
        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${API_KEY}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: "openrouter/auto",
                messages: [
  {
    role:"system",
    content:"You are ResearchPilot AI, an academic research assistant that helps students generate research topics, summaries, literature reviews, and explanations."
  },
  { role:"user", content:req.body.message }
]

            })
        });

        const data = await response.json();
        console.log("AI RESPONSE:", data);

        res.json(data);

    } catch (err) {
        console.log("SERVER ERROR:", err);
        res.json({ error: "failed" });
    }
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
