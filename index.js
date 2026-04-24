const express = require('express');
const app = express();

app.use(express.json());

// Fake news detection logic
const fakeKeywords = ["cure instantly", "100% guarantee", "shocking truth", "click here"];

function checkFakeNews(text) {
    let score = 0;

    fakeKeywords.forEach(word => {
        if (text.toLowerCase().includes(word)) {
            score++;
        }
    });

    if (score >= 2) return { result: "Fake", confidence: 90 };
    if (score === 1) return { result: "Suspicious", confidence: 60 };
    return { result: "Real", confidence: 85 };
}

// Routes
app.get('/', (req, res) => {
    res.send("Fake News Detection API Running");
});

app.post('/check', (req, res) => {
    const text = req.body.text || "";

    const result = checkFakeNews(text);

    res.json({
        ...result,
        explanation: "Based on suspicious keywords detected in text"
    });
});

// Server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});