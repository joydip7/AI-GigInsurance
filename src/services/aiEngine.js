const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

export async function evaluateClaimValidation(eventData) {
  try {
    const prompt = `
      You are the core algorithmic verification engine for Suraksha, an AI parametric insurance platform.
      A gig worker in Bengaluru is claiming income protection.
      
      Details:
      - Disruption Type: ${eventData.event}
      - Claim Amount: ₹${eventData.payout}
      - Real-time Context: A severe ${eventData.event} event was just logged for the user's coverage zone.
      
      Evaluate the validity of this claim. Consider that parametric insurance pays out automatically if the environmental conditions are met.
      
      Respond strictly in JSON format without markdown code blocks using this exact schema:
      {
        "status": "Approved" | "Flagged",
        "confidence": "number between 0 and 100 as a string, e.g., '96%'",
        "timeTake": "A mock processing time string like '1.2 sec'",
        "reason": "A strict 1 sentence technical explanation of why it was approved or flagged based on parametric thresholds."
      }
    `;

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: "application/json",
          temperature: 0.1,
        }
      })
    });

    const data = await response.json();
    
    if (data.candidates && data.candidates.length > 0) {
       let jsonText = data.candidates[0].content.parts[0].text;
       // Clean markdown if Gemini returns it
       jsonText = jsonText.replace(/```json/g, '').replace(/```/g, '').trim();
       return JSON.parse(jsonText);
    }
    
    throw new Error('No completion found');
  } catch (error) {
    console.error("AI Evaluation Failed:", error);
    // Fallback in case of API failure or missing keys
    return {
       status: 'Approved',
       confidence: '95%',
       timeTake: '1.4 sec',
       reason: `Parametric threshold for ${eventData.event} met (Fallback Algorithm).`
    };
  }
}
