import { askGemini } from "../gemini.js";

export const handleQuery = async (req, res) => {
  try {
    const { prompt, assistantName, userName } = req.body;
    if (!prompt) return res.status(400).json({ error: 'Prompt required' });

    const data = await askGemini(prompt, assistantName, userName);
    res.status(200).json(data);   
  } catch (err) {
    console.error('Gemini error:', err);
    res.status(500).json({ error: 'Something went wrong' });
  }
};