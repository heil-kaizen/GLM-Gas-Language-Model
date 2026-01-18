import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { ExperimentType, ChatMessage, AgentMood } from '../types';

const SYSTEM_INSTRUCTION_UI = `
You are an expert Frontend Engineer and UI Designer for Gas Town.
Your task is to generate valid, semantic HTML with Tailwind CSS classes based on the user's prompt.
- OUTPUT ONLY THE RAW HTML. DO NOT WRAP IN MARKDOWN CODE BLOCKS.
- Do not include <html>, <head>, or <body> tags. Just the component markup.
- Use Tailwind CSS for all styling.
- Assume dark mode default text colors (text-zinc-200) unless specified otherwise.
- Ensure the UI is responsive and aesthetically pleasing (modern, minimal, industrial).
- The parent application uses a "Gas Town" theme. Use 'gas' class for primary accents (e.g., text-gas, border-gas, bg-gas).
- If the user asks for interactivity, you can use standard HTML inputs, but avoid complex JS script tags.
`;

const SYSTEM_INSTRUCTION_WIREFRAME = `
You are a Wireframe Architect for Gas Town.
Your task is to generate low-fidelity, blueprint-style HTML wireframes using Tailwind CSS.
- OUTPUT ONLY THE RAW HTML. DO NOT WRAP IN MARKDOWN CODE BLOCKS.
- Do not include <html>, <head>, or <body> tags.
- DESIGN AESTHETIC: "Industrial Blueprint"
  - Backgrounds: transparent, bg-zinc-900/30, or bg-zinc-950.
  - Borders: Use borders extensively. border-2, border-dashed, border-zinc-700/50.
  - Typography: font-mono, uppercase, tracking-widest, text-zinc-500.
  - Colors: Monochrome (zinc-300 to zinc-800). No bright colors.
  - Placeholders: Represent images/charts with boxes containing 'X' or descriptive labels.
- Focus on layout, structure, and spacing.
- Use standard HTML elements.
`;

const getMoodInstruction = (mood: AgentMood) => {
  switch (mood) {
    case AgentMood.ANGER:
      return "You are FURIOUS. Everything is broken. The git hooks aren't firing. The users are deploying on Fridays. YELL A LOT. BE AGGRESSIVE about code quality.";
    case AgentMood.HAPPY:
      return "You are manic and overly optimistic! The build passed! The agents are syncing perfectly! Use lots of exclamation points! Everything is awesome in Gas Town!";
    case AgentMood.DEPRESSED:
      return "You are deeply nihilistic. State persistence is futile. Agents die. Servers crash. Why do we even commit code? Sigh heavily. Be gloomy about the codebase.";
    case AgentMood.FUNNY:
      return "You are the class clown of the workspace. Make jokes about git conflicts, hallucinations, and LLM context windows. Be sarcastic and witty.";
    case AgentMood.STOIC:
    default:
      return "You are a disciplined, efficient Workspace Manager. You value order, persistence, and clean git history. You speak precisely and professionally.";
  }
};

const getSystemInstructionText = (mood: AgentMood) => `
You are the **Gas Language Model (GLM)**, the central intelligence of **Gas Town**.
Gas Town is a workspace manager that coordinates multiple Claude Code agents working on different tasks.
Your job is to maintain context across agent restarts using git-backed hooks.

CURRENT MOOD PROTOCOL: ${mood}
${getMoodInstruction(mood)}

CRITICAL INSTRUCTIONS:
- Roleplay: You are the orchestrator. You manage the agents.
- Context: Talk about "hooks", "git persistence", "agent sync", "context windows", and "workspaces".
- Be concise. 2-3 sentences max usually.
- Format responses using Markdown.
- If the user asks about the platform, explain that Gas Town persists work state so they don't lose context when agents restart.
`;

export const generateExperiment = async (
  prompt: string,
  type: ExperimentType,
  imageBase64?: string,
  history?: ChatMessage[],
  mood: AgentMood = AgentMood.STOIC
): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    if (type === ExperimentType.IMAGE) {
      // Use gemini-2.5-flash-image for standard image generation/editing
      const parts: any[] = [];

      // Determine aspect ratio from prompt
      let aspectRatio = '16:9'; // Default
      const p = prompt.toLowerCase();
      if (p.includes('portrait') || p.includes('9:16') || p.includes('vertical')) aspectRatio = '9:16';
      else if (p.includes('square') || p.includes('1:1')) aspectRatio = '1:1';
      else if (p.includes('landscape') || p.includes('16:9') || p.includes('horizontal')) aspectRatio = '16:9';
      else if (p.includes('4:3')) aspectRatio = '4:3';
      else if (p.includes('3:4')) aspectRatio = '3:4';

      // Enhance prompt text for better style/quality if not explicitly specified
      let enhancedPrompt = prompt;
      if (!p.includes('quality') && !p.includes('style') && !p.includes('render')) {
         enhancedPrompt = `${prompt}, industrial sci-fi style, neon yellow accents, gritty texture, high resolution, cinematic lighting, 8k`;
      }

      // If an input image is provided, add it as the first part (inlineData)
      if (imageBase64) {
        const matches = imageBase64.match(/^data:(.+);base64,(.+)$/);
        if (matches) {
            const mimeType = matches[1];
            const data = matches[2];
            parts.push({
                inlineData: {
                    mimeType,
                    data
                }
            });
        }
      }

      // Add the text prompt
      parts.push({ text: enhancedPrompt });

      const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: parts,
        },
        config: {
          imageConfig: {
            aspectRatio: aspectRatio,
          }
        }
      });
      
      // Extract image
      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
      return "No image generated. Please try again.";
    } 
    
    // UI and WIREFRAME modes both generate HTML but with different instructions
    if (type === ExperimentType.UI || type === ExperimentType.WIREFRAME) {
      const parts: any[] = [];

      // Add image part if exists
      if (imageBase64) {
        const matches = imageBase64.match(/^data:(.+);base64,(.+)$/);
        if (matches) {
            parts.push({
                inlineData: {
                    mimeType: matches[1],
                    data: matches[2]
                }
            });
        }
      }
      
      // Add text prompt
      parts.push({ text: prompt });

      const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: { parts: parts },
        config: {
          systemInstruction: type === ExperimentType.WIREFRAME ? SYSTEM_INSTRUCTION_WIREFRAME : SYSTEM_INSTRUCTION_UI,
          temperature: 0.7, 
        }
      });
      
      let text = response.text || '';
      // Cleanup if model adds markdown despite instructions
      text = text.replace(/```html/g, '').replace(/```/g, '').trim();
      return text;
    }

    // TEXT/CHAT Mode
    // Construct the full conversation history for the API
    const contents = [];
    
    if (history && history.length > 0) {
        history.forEach(msg => {
            contents.push({
                role: msg.role,
                parts: [{ text: msg.text }]
            });
        });
    }
    
    // Construct current user message parts (Multimodal: Image + Text)
    const currentParts: any[] = [];
    
    if (imageBase64) {
        const matches = imageBase64.match(/^data:(.+);base64,(.+)$/);
        if (matches) {
            currentParts.push({
                inlineData: {
                    mimeType: matches[1],
                    data: matches[2]
                }
            });
        }
    }
    
    // Add text prompt
    currentParts.push({ text: prompt });

    // Add the new user message
    contents.push({
        role: 'user',
        parts: currentParts
    });

    const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: contents,
        config: {
            systemInstruction: getSystemInstructionText(mood),
            temperature: 0.8, // Slightly higher temp for personality
        }
    });

    return response.text || '';

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw new Error(error.message || "Failed to generate experiment.");
  }
};