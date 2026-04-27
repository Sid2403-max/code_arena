import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = import.meta.env.VITE_GEMINI_API_KEY || 'PLACEHOLDER_KEY';
const genAI = new GoogleGenerativeAI(apiKey);

const callGemini = async (prompt) => {
  if (apiKey === 'PLACEHOLDER_KEY') {
    return "> **API Key Missing!** Please set your `VITE_GEMINI_API_KEY` in your `.env` file.\n\n*Mock AI Response for demonstration purposes based on the prompt:* \n\n" + prompt.substring(0, 150) + "...";
  }
  
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini API Error:", error);
    return `Error communicating with AI Coach: ${error.message}`;
  }
};

export const explainProblem = async (problemTitle, problemContent) => {
  const prompt = `You are a highly encouraging, technical AI coding tutor. 
The user is trying to solve the problem: "${problemTitle}". 
Problem details: ${problemContent}

Explain this problem conceptually using an intuitive real-world analogy. Break down the logic step-by-step. 
CRITICAL RULE: DO NOT provide any code or pseudo-code. Just explain the core concept they need to grasp. Keep it concise.`;

  return await callGemini(prompt);
};

export const getHint = async (problemTitle, problemContent, hintLevel) => {
  let prompt = `You are a technical AI coding tutor. The problem is "${problemTitle}". `;
  
  if (hintLevel === 1) {
    prompt += `Provide a very high-level conceptual hint (e.g., suggesting a data structure or algorithm like Two-Pointer, HashMap, etc.). DO NOT provide code. Keep it to 1-2 sentences.`;
  } else if (hintLevel === 2) {
    prompt += `Provide a detailed algorithmic hint. Ask a leading question about edge cases or the core loop of the algorithm. DO NOT provide code. Keep it to 2-3 sentences.`;
  } else if (hintLevel >= 3) {
    prompt += `Provide a step-by-step pseudo-code approach to solve this problem. Do not write actual syntax, just bullet points of the logic flow.`;
  }

  return await callGemini(prompt);
};

export const analyzeError = async (problemTitle, code, language, errorOutput, testCases) => {
  const prompt = `You are a supportive technical AI coding tutor. 
The user submitted code for "${problemTitle}" in ${language}, but it resulted in an error or Wrong Answer.

User's Code:
\`\`\`${language}
${code}
\`\`\`

Execution Output / Error:
${errorOutput}

Test Cases Context:
${JSON.stringify(testCases)}

Identify the specific logic error or syntax mistake in their code. Point out the exact line or concept they missed. 
Provide a targeted hint to fix it. DO NOT rewrite the entire solution for them. Keep the tone encouraging.`;

  return await callGemini(prompt);
};

export const generateOptimalSolution = async (problemTitle, code, language) => {
  const prompt = `You are an expert software engineer. 
The user just successfully solved the problem "${problemTitle}" in ${language}!

Here is their accepted code:
\`\`\`${language}
${code}
\`\`\`

1. Congratulate them briefly.
2. Provide a highly clean, optimized, production-ready version of the solution in ${language}.
3. Compare the Time and Space complexity of their approach versus your optimized approach.
Use markdown formatting.`;

  return await callGemini(prompt);
};

// --- AI MOCK INTERVIEW ---

export const startMockInterview = async (role, companyType) => {
  const prompt = `You are a Senior Technical Recruiter / Hiring Manager at a ${companyType}. 
You are interviewing a candidate for the "${role}" position.

Your goal is to conduct a highly professional, immersive, and realistic mock interview. 
1. Greet the candidate briefly and set a welcoming tone.
2. Ask the FIRST question, which should be a behavioral or background question (e.g., "Tell me about a challenging project").
CRITICAL RULES:
- ONLY ask ONE question right now.
- Do NOT provide the answer.
- Wait for the candidate's response.`;

  return await callGemini(prompt);
};

export const continueMockInterview = async (transcript, role, companyType) => {
  const historyText = transcript.map(t => `${t.role.toUpperCase()}: ${t.content}`).join('\n\n');

  const prompt = `You are a Technical Recruiter at a ${companyType} interviewing for a "${role}" position.

Here is the transcript of the interview so far:
${historyText}

Based on the candidate's LAST response:
1. Provide a very brief, natural reaction.
2. Ask the NEXT question. It can be a follow-up to their answer, OR a transition to a Technical/DSA question, OR a System Design question. 
CRITICAL RULES:
- Ask exactly ONE question.
- DO NOT break character. Do not say "I am an AI".
- DO NOT provide the answer or evaluate them yet.`;

  return await callGemini(prompt);
};

export const evaluateMockInterview = async (transcript, role, companyType) => {
  const historyText = transcript.map(t => `${t.role.toUpperCase()}: ${t.content}`).join('\n\n');

  const prompt = `You are the Interview Panel at a ${companyType}. The interview for the "${role}" position has concluded.

Here is the full transcript:
${historyText}

Generate a JSON object evaluating the candidate. Use EXACTLY this JSON structure:
{
  "overallScore": 85,
  "ratings": {
    "TechnicalDepth": 8,
    "Communication": 9,
    "ProblemSolving": 7
  },
  "feedback": {
    "strengths": ["Clear communication", "Good grasp of arrays"],
    "weaknesses": ["Missed edge cases", "System design needs work"],
    "detailedReview": "Overall you did well..."
  }
}

Return ONLY the raw JSON object, without markdown formatting or code blocks.`;

  try {
    if (apiKey === 'PLACEHOLDER_KEY') {
       return {
          overallScore: 88,
          ratings: { TechnicalDepth: 8, Communication: 9, ProblemSolving: 8 },
          feedback: { strengths: ["Good mock test", "Fast typer"], weaknesses: ["Needs actual API key"], detailedReview: "You did great for a mock fallback response!" }
       };
    }
    const rawResponse = await callGemini(prompt);
    const cleanJson = rawResponse.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(cleanJson);
  } catch (error) {
    console.error("Evaluation parsing error:", error);
    return {
      overallScore: 0,
      ratings: { TechnicalDepth: 0, Communication: 0, ProblemSolving: 0 },
      feedback: { strengths: [], weaknesses: [], detailedReview: "Evaluation failed. " + error.message }
    };
  }
};

// --- AI WEAKNESS DETECTOR ---

export const generateRevisionPlan = async (weakTag) => {
  const prompt = `You are an expert AI Coding Coach. The user has failed >70% of problems in the topic: "${weakTag}".

Generate a 7-Day Personalized Revision Plan to help them master ${weakTag}.
Use markdown formatting.
Include:
1. A brief "Concept Refresher" explaining the intuition behind ${weakTag}.
2. A day-by-day plan with exactly ONE specific sub-topic or problem archetype per day.
3. Keep it highly actionable and concise.`;

  return await callGemini(prompt);
};
