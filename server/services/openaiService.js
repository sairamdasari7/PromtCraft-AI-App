import axios from "axios";

const HF_API_KEY = process.env.HF_API_KEY;

// 🔹 TEXT ENHANCEMENT
export const enhancePromptService = async (prompt) => {
  try {
    const res = await axios.post(
      "https://api-inference.huggingface.co/models/gpt2",
      {
        inputs: `Improve this prompt for image generation: ${prompt}`
      },
      {
        headers: {
          Authorization: `Bearer ${HF_API_KEY}`
        }
      }
    );

    return res.data[0]?.generated_text || prompt;
  } catch (error) {
    console.error(error.message);
    return prompt; 
  }
};

// 🔹 IMAGE GENERATION
export const generateImageService = async (prompt) => {
  try {
    const res = await axios.post(
      "https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-2",
      { inputs: prompt },
      {
        headers: {
          Authorization: `Bearer ${process.env.HF_API_KEY}`,
          "Content-Type": "application/json"
        },
        responseType: "arraybuffer",
        validateStatus: () => true
      }
    );

    const contentType = res.headers["content-type"];

    // 🔴 If error response
    if (contentType.includes("application/json")) {
      const errorData = JSON.parse(res.data.toString());

      console.error("HF ERROR:", errorData);

      // 👇 fallback image (VERY IMPORTANT FOR DEMO)
      return [
        {
          url: "https://via.placeholder.com/512x512.png?text=AI+Image+Generating..."
        }
      ];
    }

    // ✅ Success
    const base64 = Buffer.from(res.data, "binary").toString("base64");

    return [
      {
        url: `data:image/png;base64,${base64}`
      }
    ];
  } catch (error) {
    console.error("FINAL ERROR:", error.message);

    // 👇 fallback (never crash UI)
    return [
      {
        url: "https://via.placeholder.com/512x512.png?text=Try+Again"
      }
    ];
  }
};