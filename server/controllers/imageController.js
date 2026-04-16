import { generateImageService } from "../services/openaiService.js";

export const generateImage = async (req, res, next) => {
  try {
    const { prompt } = req.body;
    const images = await generateImageService(prompt);
    res.json({ images });
  } catch (err) {
    next(err);
  }
};


