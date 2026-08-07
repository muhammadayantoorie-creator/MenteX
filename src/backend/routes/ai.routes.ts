import { Router } from 'express';
import { GoogleGenAI } from '@google/genai';

const router = Router();

router.post('/chat', async (req, res) => {
  try {
    const { prompt, context, role } = req.body;

    if (!prompt || typeof prompt !== 'string') {
      res.status(400).json({ error: 'Prompt string is required' });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY;

    // Fallback response generator if API key is not provided or if error occurs
    const getFallbackAnswer = (userPrompt: string, userRole: string = 'User') => {
      const query = userPrompt.toLowerCase();
      if (query.includes('schedule') || query.includes('exam')) {
        return `MenteX Assistant (${userRole}): Academic exams are structured in 3 daily slots: Morning (09:00 AM - 12:00 PM), Afternoon (02:00 PM - 05:00 PM), and Evening. All seating arrangements are generated automatically using anti-cheat blended algorithms.`;
      }
      if (query.includes('seat') || query.includes('room') || query.includes('allocation')) {
        return `MenteX Assistant (${userRole}): Seat allocations are optimized to keep adjacent students from the same department spaced apart. Check the 'Seat Allocation' tab or your Portal for assigned seat numbers and room maps.`;
      }
      if (query.includes('duty') || query.includes('teacher') || query.includes('invigilator')) {
        return `MenteX Assistant (${userRole}): Faculty members can view invigilator duties in the 'Teacher Duty Allocation' panel. Duty schedules prevent back-to-back shift overlaps.`;
      }
      if (query.includes('admit') || query.includes('card') || query.includes('qr')) {
        return `MenteX Assistant (${userRole}): Digital Admit Cards include encrypted QR codes for instant hall entry verification. Students can download or print cards directly from the Student Portal.`;
      }
      return `MenteX Assistant (${userRole}): I am your MenteX Copilot. How can I assist you with exam schedules, room seating, invigilations, or university academic policies?`;
    };

    if (!apiKey) {
      const reply = getFallbackAnswer(prompt, role);
      res.json({ reply, source: 'smart-assistant' });
      return;
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const systemInstruction = `You are MenteX AI, the Enterprise Examination Management Assistant for National University of Technology (NUTECH).
Your goal is to provide concise, accurate, and professional guidance regarding exam schedules, seating plans, invigilator duties, admit cards, and university regulations.
User Role: ${role || 'User'}.
System Context: ${JSON.stringify(context || {})}.
Be helpful, precise, and polite. Keep responses under 150 words unless detailed explanations are requested.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const reply = response.text || getFallbackAnswer(prompt, role);
    res.json({ reply, source: 'gemini-3.6-flash' });
  } catch (err: any) {
    console.error('AI Assistant endpoint error:', err);
    res.json({
      reply: `MenteX Assistant: I'm currently operating in offline mode. Please refer to the University Registrar guidelines or check the help section for scheduling rules.`,
      source: 'fallback',
    });
  }
});

export default router;
