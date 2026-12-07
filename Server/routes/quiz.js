const express = require('express');
const { GoogleGenAI, Type } = require('@google/genai');

const router = express.Router();

// Reads GEMINI_API_KEY automatically from process.env
const ai = new GoogleGenAI({});

router.post('/generate', async (req, res) => {
  try {
    const { topic, numQuestions = 5, difficulty = 'medium' } = req.body;

    if (!topic || !topic.trim()) {
      return res.status(400).json({
        success: false,
        error: 'Topic is required',
      });
    }

    const prompt = `Generate a ${difficulty} difficulty multiple-choice quiz with ${numQuestions} questions about "${topic.trim()}". Each question must have 4 options and 1 correct answer.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          description: 'List of multiple-choice quiz questions',
          items: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Four answer choices',
              },
              correctAnswer: {
                type: Type.STRING,
                description: 'Exact match to one of the strings in options',
              },
              explanation: {
                type: Type.STRING,
                description: 'Brief explanation of why the answer is correct',
              },
            },
            required: ['question', 'options', 'correctAnswer', 'explanation'],
          },
        },
      },
    });

    const quiz = JSON.parse(response.text);
    return res.status(200).json({ success: true, quiz });
  } catch (error) {
    console.error('Gemini Quiz Generation Error:', error);
    return res.status(500).json({
      success: false,
      error: error.message || 'Failed to generate quiz',
    });
  }
});

module.exports = router;