import { enhancePromptService } from "../services/openaiService.js";

export const enhanceText = async (req, res, next) => {
  try {
    const { prompt } = req.body;
    if (!prompt) throw new Error("Prompt required");
    const enhanced = await enhancePromptService(prompt);
    res.json({ enhanced });
  } catch (err) {
    next(err);
  }
};
