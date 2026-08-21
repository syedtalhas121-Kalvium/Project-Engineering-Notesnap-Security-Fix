const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';

export async function summarizeNotes(notes) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error('OPENAI_API_KEY is not configured.');
  }

  const response = await fetch(OPENAI_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are a concise study note summariser. Return a bullet-point summary of the key concepts.',
        },
        { role: 'user', content: notes },
      ],
    }),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error?.message || 'OpenAI request failed.');
  }

  const summary = data.choices?.[0]?.message?.content;
  if (!summary) {
    throw new Error('OpenAI returned an empty summary.');
  }

  return summary;
}
