const OpenAI = require("openai");

const client = new OpenAI({
    apiKey: process.env.GROQ_API_KEY,
    baseURL: "https://api.groq.com/openai/v1",
});

exports.summarize = async (req, res) => {
    try {
        const { text } = req.body;

        const response = await client.chat.completions.create({
            model: "llama-3.3-70b-versatile",
            messages: [
                { role: "user", content: `Return ONLY summary text. Do NOT repeat original note:\n${text}` }
            ],
        });

        res.json({ summary: response.choices[0].message.content });

    } catch (err) {
        console.log(err.response?.data || err.message);
        res.status(500).json({ error: "AI summarize failed" });
    }
};


exports.generateTitle = async (req, res) => {
    try {
        const { text } = req.body;

        const response = await client.chat.completions.create({
            model: "llama-3.3-70b-versatile",
            messages: [
                { role: "user", content: `Generate a short title for this note and dont use inverted comma on title:\n${text}` }
            ],
        });

        res.json({ title: response.choices[0].message.content });

    } catch (err) {
        res.status(500).json({ error: "AI title failed" });
    }
};



exports.fixGrammar = async (req, res) => {
    try {
        const { text } = req.body;

        const response = await client.chat.completions.create({
            model: "llama-3.3-70b-versatile",
            messages: [
                { role: "user", content: `Fix grammar only. Return corrected text only:\n${text}` }
            ],
        });

        res.json({ text: response.choices[0].message.content });

    } catch {
        res.status(500).json({ error: "Grammar fix failed" });
    }
};



exports.translate = async (req, res) => {
    try {
        const { text, language } = req.body;

        const response = await client.chat.completions.create({
            model: "llama-3.3-70b-versatile",
            messages: [
                { role: "user", content: `Translate into ${language}.Return only translated text:\n${text}` }
            ],
        });

        res.json({ text: response.choices[0].message.content });

    } catch {
        res.status(500).json({ error: "Translate failed" });
    }
};