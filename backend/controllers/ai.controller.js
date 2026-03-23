import Groq from "groq-sdk";

export const chatWithAI = async (req, res) => {
	try {
        const { messages } = req.body;

        // Ensure the API key exists
        if (!process.env.GROQ_API_KEY) {
            return res.status(500).json({ message: "Groq API Key is missing from the environment variables." });
        }

        const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
        
        const systemPrompt = {
            role: "system",
            content: "You are a friendly, helpful, and concise AI shopping assistant for an online e-commerce store. Answer customer questions about products, store policies, or give recommendations. Keep your answers brief, engaging, and use emojis occasionally!"
        };

		const chatCompletion = await groq.chat.completions.create({
			messages: [systemPrompt, ...messages],
			model: "llama-3.1-8b-instant",
            temperature: 0.7,
            max_tokens: 1024,
		});

        const reply = chatCompletion.choices[0]?.message?.content || "I'm sorry, I couldn't process that.";
		res.status(200).json({ reply });
	} catch (error) {
		console.log("Error in AI Controller:", error.message);
		res.status(500).json({ message: "Failed to chat with AI", error: error.message });
	}
};
