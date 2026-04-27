import axios from 'axios';

// Get keys from env or use placeholders. 
const API_HOST = import.meta.env.VITE_JUDGE0_HOST || 'judge0-ce.p.rapidapi.com';
const API_KEY = import.meta.env.VITE_JUDGE0_KEY || 'YOUR_RAPIDAPI_KEY_PLACEHOLDER';

const languageMap = {
  'javascript': 93, // Node.js
  'python': 71,     // Python 3
  'java': 62,       // Java
  'cpp': 54         // C++ (GCC)
};

export const submitToJudge0 = async (sourceCode, language, stdIn = '') => {
  const languageId = languageMap[language.toLowerCase()];
  
  if (!languageId) {
    throw new Error(`Unsupported language: ${language}`);
  }

  const options = {
    method: 'POST',
    url: `https://${API_HOST}/submissions`,
    params: { base64_encoded: 'false', fields: '*' },
    headers: {
      'content-type': 'application/json',
      'X-RapidAPI-Host': API_HOST,
      'X-RapidAPI-Key': API_KEY
    },
    data: {
      language_id: languageId,
      source_code: sourceCode,
      stdin: stdIn
    }
  };

  try {
    const response = await axios.request(options);
    return response.data.token;
  } catch (error) {
    console.error("Error submitting to Judge0:", error);
    throw error;
  }
};

export const getJudge0Submission = async (token) => {
  const options = {
    method: 'GET',
    url: `https://${API_HOST}/submissions/${token}`,
    params: { base64_encoded: 'false', fields: '*' },
    headers: {
      'X-RapidAPI-Host': API_HOST,
      'X-RapidAPI-Key': API_KEY
    }
  };

  try {
    const response = await axios.request(options);
    return response.data;
  } catch (error) {
    console.error("Error fetching submission from Judge0:", error);
    throw error;
  }
};

export const runCode = async (sourceCode, language, testCases) => {
  // For 'Run', we run against the first sample testcase for simplicity
  const sampleInput = testCases && testCases.length > 0 ? testCases[0].input : '';
  
  try {
    const token = await submitToJudge0(sourceCode, language, sampleInput);
    
    // Poll for result
    let result;
    for (let i = 0; i < 15; i++) {
      await new Promise(resolve => setTimeout(resolve, 1000));
      result = await getJudge0Submission(token);
      if (result.status.id >= 3) { 
        break;
      }
    }
    
    return result;
  } catch (error) {
    throw error;
  }
};
