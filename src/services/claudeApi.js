// Claude API service
export async function generateAppWithClaude(prompt, apiKey, onProgress) {
    if (!apiKey) {
        throw new Error('API key is required');
    }

    const systemPrompt = `You are an expert React developer. Generate a complete, working React component based on the user's request. 

IMPORTANT RULES:
1. Return ONLY the component code, no explanations
2. Use functional components with hooks
3. Include all necessary imports at the top
4. Use Tailwind CSS classes for styling
5. Make it visually appealing and professional
6. Include sample data if needed
7. The component should be self-contained and work immediately
8. Use React.useState, React.useEffect etc (not import statements for hooks)

Format:
\`\`\`jsx
function ComponentName() {
  // component code here
}
\`\`\``;

    try {
        onProgress?.('Connecting to Claude API...');

        const response = await fetch('https://api.anthropic.com/v1/messages', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': apiKey,
                'anthropic-version': '2023-06-01'
            },
            body: JSON.stringify({
                model: 'claude-sonnet-4-20250514',
                max_tokens: 4096,
                messages: [{
                    role: 'user',
                    content: `Create a React component for: ${prompt}`
                }],
                system: systemPrompt
            })
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error?.message || 'API request failed');
        }

        onProgress?.('Generating component...');
        const data = await response.json();
        const content = data.content[0].text;

        // Extract code from markdown code blocks
        const codeMatch = content.match(/```(?:jsx|javascript|js)?\n([\s\S]*?)\n```/);
        const code = codeMatch ? codeMatch[1] : content;

        onProgress?.('Component generated successfully!');
        return code.trim();
    } catch (error) {
        console.error('Claude API Error:', error);
        throw error;
    }
}

// Chatbot conversation
export async function chatWithClaude(message, conversationHistory, apiKey) {
    if (!apiKey) {
        throw new Error('API key is required');
    }

    const systemPrompt = `You are a helpful assistant representing a PM and AI professional. Answer questions about:
- Product Management experience and methodologies
- AI/ML product development
- Technical background in software engineering
- Portfolio projects and case studies
- Career journey and expertise

Keep responses concise, professional, and friendly. If asked about specific projects, mention the Vibe Code Challenge portfolio and example apps (EV Route Optimizer, AI Wedding Planner, Job Tracker).`;

    try {
        const messages = [
            ...conversationHistory,
            { role: 'user', content: message }
        ];

        const response = await fetch('https://api.anthropic.com/v1/messages', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': apiKey,
                'anthropic-version': '2023-06-01'
            },
            body: JSON.stringify({
                model: 'claude-sonnet-4-20250514',
                max_tokens: 1024,
                messages: messages,
                system: systemPrompt
            })
        });

        if (!response.ok) {
            throw new Error('Chat request failed');
        }

        const data = await response.json();
        return data.content[0].text;
    } catch (error) {
        console.error('Chat Error:', error);
        throw error;
    }
}
