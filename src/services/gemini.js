// Gemini AI API Service
const GEMINI_API_KEY = process.env.REACT_APP_GEMINI_API_KEY;
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

class GeminiService {
  constructor() {
    this.apiKey = GEMINI_API_KEY;
    this.apiUrl = GEMINI_API_URL;
  }

  async callGeminiAPI(prompt, schema = null) {
    try {
      const requestBody = {
        contents: [{
          parts: [{
            text: prompt
          }]
        }]
      };

      // Add schema for structured responses if provided
      if (schema) {
        requestBody.generationConfig = {
          responseMimeType: "application/json",
          responseSchema: schema
        };
      }

      const response = await fetch(`${this.apiUrl}?key=${this.apiKey}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        throw new Error(`Gemini API error! status: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.candidates && data.candidates[0] && data.candidates[0].content) {
        const content = data.candidates[0].content.parts[0].text;
        return schema ? JSON.parse(content) : content;
      }
      
      throw new Error('Invalid response from Gemini API');
    } catch (error) {
      console.error('Gemini API Error:', error);
      throw error;
    }
  }

  async generateCourseOutline(title, description) {
    const prompt = `Generate a comprehensive course outline for: "${title}"
    Description: ${description}
    
    Create a structured course with 3-5 chapters, each containing 2-4 lessons and an optional quiz.
    Each lesson should have a clear title and brief description.
    Each quiz should have 3-5 multiple choice questions.`;

    const schema = {
      type: "OBJECT",
      properties: {
        title: { type: "STRING" },
        description: { type: "STRING" },
        chapters: {
          type: "ARRAY",
          items: {
            type: "OBJECT",
            properties: {
              title: { type: "STRING" },
              lessons: {
                type: "ARRAY",
                items: {
                  type: "OBJECT",
                  properties: {
                    title: { type: "STRING" },
                    content: { type: "STRING" }
                  }
                }
              },
              quiz: {
                type: "OBJECT",
                properties: {
                  questions: {
                    type: "ARRAY",
                    items: {
                      type: "OBJECT",
                      properties: {
                        question: { type: "STRING" },
                        options: {
                          type: "ARRAY",
                          items: { type: "STRING" }
                        },
                        correctAnswer: { type: "NUMBER" }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    };

    return this.callGeminiAPI(prompt, schema);
  }

  async generateLessonContent(lessonTitle, courseContext) {
    const prompt = `Generate detailed lesson content for: "${lessonTitle}"
    Course context: ${courseContext}
    
    Create comprehensive, educational content that is engaging and informative.
    Include examples, explanations, and practical applications where relevant.`;

    return this.callGeminiAPI(prompt);
  }

  async askAITutor(question, lessonContext) {
    const prompt = `You are an AI tutor helping a student with their lesson.
    
    Lesson context: ${lessonContext}
    
    Student question: ${question}
    
    Provide a helpful, clear, and educational response based on the lesson context.
    If the question is not related to the lesson content, politely redirect the student to the lesson material.`;

    return this.callGeminiAPI(prompt);
  }
}

export const geminiService = new GeminiService();
export default geminiService;