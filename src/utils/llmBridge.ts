const RESPONSES: Record<string, string> = {
  hello: "Hello! I'm here to help you communicate. What do you need?",
  hi: "Hi there! How can I assist you today?",
  help: "I'm here to help. Try the SOS button for emergencies, or tap a quick message to speak.",
  hungry: "Let's tell someone you are hungry. I can speak it for you.",
  pain: "I'm sorry you're in pain. I can alert your caretaker right now if you press SOS.",
  doctor: "I can help you call a doctor. Open the Emergency page and tap Call Ambulance.",
  water: "I'll let people know you need water.",
  bathroom: "I'll communicate that you need the bathroom.",
  family: "Your emergency contacts are listed under Settings.",
  thanks: "You're very welcome.",
};

export async function getAIResponse(prompt: string): Promise<string> {
  const p = prompt.toLowerCase().trim();
  for (const k of Object.keys(RESPONSES)) {
    if (p.includes(k)) {
      await new Promise(r => setTimeout(r, 700));
      return RESPONSES[k];
    }
  }
  await new Promise(r => setTimeout(r, 1200));
  return `I understood: "${prompt}". I can speak this aloud for you, send it to your caretaker, or trigger SOS if it's urgent.`;
  // To use a real LLM later: call your backend/edge function and return the text.
}
