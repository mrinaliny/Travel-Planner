
import { GoogleGenAI } from "@google/genai";
import { PlannerInput, TravelPlan } from "../types";

export const generateTravelPlan = async (input: PlannerInput): Promise<TravelPlan> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

  // Gemini 2.5 series is required for Google Maps grounding tools.
  // Using gemini-2.5-flash to satisfy the tool requirement while maintaining speed and performance.
  const prompt = `
    You are a world-class travel agent specializing in cost-optimized, professional itineraries for a hackathon-winning application.
    
    TRIP DETAILS:
    - From: ${input.origin}
    - To: ${input.destination}
    - Duration: ${input.durationDays} days
    - Number of People: ${input.numberOfPeople}
    - Preferred Travel Mode: ${input.preferredMode}
    - Additional Preferences: ${input.preferences || 'None'}

    CRITICAL INSTRUCTIONS FOR HACKATHON EXCELLENCE:
    1. CURRENCY: ALL costs MUST be in Indian Rupees (INR). Use the symbol ₹ in your internal reasoning but return numbers only in the JSON.
    2. EXTREME BUDGET OPTIMIZATION: Estimate the ABSOLUTE LOWEST price possible in INR. Prioritize local transport (State buses, sleeper class trains, local rickshaws), shared economy, hostels, and free local activities. You must act as a 'budget ninja'.
    3. COST CALCULATION: All costs MUST be calculated as a TOTAL for the group of ${input.numberOfPeople} traveler(s).
    4. LOGISTICAL PRECISION: Use Google Maps grounding to identify exact station names, boarding terminals, and deboarding points.
    
    STRICT SECTION ORDERING:
    1. DETAILED ROAD MAP: Navigation logistics (where to board, where to deboard).
    2. TRAVEL OPTIONS: Inter-city/major transport options, sorted by total cost in INR (CHEAPEST FIRST).
    3. PLACES TO VISIT: Day-by-day chronological itinerary with time slots and activities.
    4. DETAILED INVESTMENT: Final capital breakdown for the entire group in INR.

    MANDATORY JSON STRUCTURE:
    {
      "origin": "string",
      "destination": "string",
      "numberOfPeople": number,
      "estimatedTotalBudget": number,
      "summary": "Professional executive summary focusing on achieving the absolute lowest possible price in INR through strategic planning.",
      "transitGuide": [
        { "instruction": "string with specific boarding/deboarding details", "type": "Boarding" | "Deboarding" | "Transfer", "location": "Exact Station or Place name" }
      ],
      "routes": [
        { "mode": "FLIGHT" | "TRAIN" | "BUS" | "CAR", "duration": "string", "estimatedCost": number, "description": "string", "pros": ["string"], "cons": ["string"] }
      ],
      "itinerary": [
        {
          "day": number,
          "title": "string",
          "activities": [
            { "timeSlot": "string", "activity": "string", "locationName": "string", "description": "string" }
          ]
        }
      ],
      "expenses": [
        { "category": "string", "amount": number, "details": "string" }
      ]
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        tools: [{ googleMaps: {} }, { googleSearch: {} }],
        thinkingConfig: { thinkingBudget: 4000 }
      },
    });

    const text = response.text || "";
    let jsonStr = text;
    // Extract JSON from potential markdown markers
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      jsonStr = jsonMatch[0];
    }

    const data = JSON.parse(jsonStr);

    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const links = groundingChunks.map((chunk: any) => {
      if (chunk.maps) return { title: chunk.maps.title, uri: chunk.maps.uri };
      if (chunk.web) return { title: chunk.web.title, uri: chunk.web.uri };
      return null;
    }).filter(Boolean);

    return {
      ...data,
      groundingLinks: links
    };
  } catch (error) {
    console.error("Error generating travel plan:", error);
    throw error;
  }
};
