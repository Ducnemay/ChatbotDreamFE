const DREAM_API_BASE = 'https://localhost:7164/api/Dream';

export const dreamService = {
  getInterpretDreamConfig: (description) => ({
    url: `${DREAM_API_BASE}/interpret-dream`,
    options: {
      method: 'POST', 
      data: { description },
      headers: {
        'Content-Type': 'application/json',
      }
    }
  }),

  interpretDreamAsync: async (description) => {
    try {
      const response = await fetch(`${DREAM_API_BASE}/interpret-dream`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ description })
      });
      
      if (!response.ok) {
        throw new Error('Failed to interpret dream');
      }
      
      return await response.json();
    } catch (error) {
      throw error;
    }
  }
};