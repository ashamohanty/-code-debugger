import { Router } from "express";
import { GoogleGenerativeAI } from "@google/generative-ai";

const router = Router();

const SYSTEM_PROMPT = `You are an expert code debugger and assistant, similar to GitHub Copilot.
When given code, you must:
1. Detect all errors (syntax, logic, runtime, security)
2. Explain each error clearly
3. Provide a corrected version of the code
4. Suggest improvements and best practices

Respond ONLY in valid JSON format with no markdown, no code blocks, just raw JSON:
{
  "errors": [
    {
      "line": <line number or null>,
      "type": "<Syntax|Logic|Runtime|Security|Warning>",
      "message": "<clear description of the error>",
      "fix": "<how to fix this specific error>"
    }
  ],
  "correctedCode": "<full corrected code as a string>",
  "explanation": "<overall summary of what was wrong and what was fixed>",
  "improvements": ["<suggestion 1>", "<suggestion 2>"]
}
If there are no errors, return an empty errors array and set correctedCode to the original code.`;

router.post("/", async (req, res) => {
  const { code, language } = req.body;

  if (!code || !code.trim()) {
    return res.status(400).json({ error: "No code provided" });
  }

  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `${SYSTEM_PROMPT}\n\nLanguage: ${language || "auto-detect"}\n\nCode:\n${code}`;

    const result = await model.generateContent(prompt);
    const text = result.response.text().trim();

    // Strip markdown code blocks if Gemini wraps the response
    const cleaned = text.replace(/^```json\n?/, "").replace(/^```\n?/, "").replace(/\n?```$/, "");
    const parsed = JSON.parse(cleaned);
    res.json(parsed);
  } catch (err) {
    console.error("ERROR:", err.message);
    res.status(500).json({ error: err.message || "AI analysis failed." });
  }
});

export default router;