const express = require('express');
const cors = require('cors');
const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();
const PORT = 3000;

// Initialize Google AI
const genAI = new GoogleGenerativeAI("AIzaSyDOozsxJZKF3e1z1pBCF9LZ3SweZN4fyao");

app.use(cors());
app.use(express.json({ limit: '10mb' }));

app.post('/analyze', async (req, res) => {
    try {
        const { imageBase64 } = req.body;
        
        // Use gemini-1.5-flash which is the most efficient for images
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        const prompt = "Identify this plant and analyze its health. Provide a diagnosis and a remedy. Return ONLY a JSON object like this: { \"healthScore\": 85, \"diagnosis\": \"Example Diagnosis\", \"remedy\": \"Example Remedy\" }";

        const image = {
            inlineData: {
                data: imageBase64,
                mimeType: "image/jpeg",
            },
        };

        const result = await model.generateContent([prompt, image]);
        const response = await result.response;
        const text = response.text().replace(/```json/g, '').replace(/```/g, '').trim();
        
        res.json(JSON.parse(text));
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "AI Analysis failed" });
    }
});

app.listen(PORT, () => {
    console.log(`✅ VitaPlanta Backend running on http://localhost:${PORT}`);
});