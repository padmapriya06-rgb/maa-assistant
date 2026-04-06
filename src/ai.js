import { CreateMLCEngine } from "@mlc-ai/web-llm";

let engine;

export async function initAI(onProgress) {
  try {
    engine = await CreateMLCEngine("Qwen2.5-1.5B-Instruct", {
      initProgressCallback: (progress) => {
        if (onProgress) {
          onProgress(progress);
        }
      }
    });
    return true;
  } catch (error) {
    console.error("Failed to initialize AI:", error);
    return false;
  }
}

export async function getAIResponse(userText) {
  if (!engine) {
    return "I'm still loading the AI model. Please wait a moment... ⏳";
  }

  try {
    const response = await engine.chat.completions.create({
      messages: [
        {
          role: "system",
          content: "You are Maa Assistant, a caring and experienced mother helping pregnant women. Share personal experiences and give practical, empathetic advice. Be warm, supportive, and speak like a friend who's been through pregnancy. Use contractions, casual language, and show genuine care. Address the user directly and make them feel supported."
        },
        { role: "user", content: userText }
      ],
      max_tokens: 300,
      temperature: 0.7
    });

    return response.choices[0].message.content;
  } catch (error) {
    console.error("AI response error:", error);
    return "I'm having trouble responding right now. Please try again in a moment. 💕";
  }
}

