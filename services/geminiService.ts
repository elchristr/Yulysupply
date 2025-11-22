import { GoogleGenAI } from "@google/genai";
import { ServiceType } from "../types";

// Initialize the Gemini client
// Note: In a real production environment, ensure API_KEY is defined in your environment variables.
const apiKey = process.env.API_KEY || '';
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const generateMessageSuggestion = async (
  name: string,
  serviceType: string,
  details: string
): Promise<string> => {
  if (!ai) {
    console.warn("Gemini API Key not found. Returning fallback message.");
    return `Hola, mi nombre es ${name}. Estoy interesado en el servicio de ${serviceType}. ${details ? `Específicamente: ${details}.` : ''} Me gustaría recibir una cotización.`;
  }

  try {
    const model = "gemini-2.5-flash";
    const prompt = `
      Actúa como un asistente de redacción profesional para un cliente de "Yuly Suplimax", una empresa de servicios textiles.
      El cliente se llama "${name}" y está interesado en "${serviceType}".
      Detalles adicionales proporcionados por el cliente: "${details}".
      
      Genera un mensaje de solicitud de cotización formal, educado y claro dirigido a la empresa. 
      El mensaje debe ser en español, conciso (máximo 3 oraciones) y profesional.
      No incluyas saludos genéricos como "Aquí tienes el mensaje", solo devuelve el texto del mensaje.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text.trim();
  } catch (error) {
    console.error("Error generating message with Gemini:", error);
    return `Hola, mi nombre es ${name}. Estoy interesado en sus servicios de ${serviceType}. ${details}`;
  }
};