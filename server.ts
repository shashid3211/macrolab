import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import OpenAI from 'openai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// In-memory store for inquiries (provides an honest, verifiable endpoint)
const receivedEnquiries: Array<{
  id: string;
  timestamp: string;
  fullName: string;
  institution: string;
  email: string;
  phone: string;
  category: string;
  message: string;
}> = [];

// Contact & Institutional Enquiry API
app.post('/api/contact', (req: Request, res: Response) => {
  const { fullName, institution, email, phone, category, message } = req.body;

  if (!fullName || !email || !category || !message) {
    return res.status(400).json({
      error: 'Please provide full name, email, category, and message.',
    });
  }

  const enquiry = {
    id: `ML-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    timestamp: new Date().toISOString(),
    fullName,
    institution: institution || 'Individual Learner / Non-specified',
    email,
    phone: phone || 'Not provided',
    category,
    message,
  };

  receivedEnquiries.push(enquiry);
  console.log(`[MacroLab Enquiry Received]`, enquiry);

  return res.status(200).json({
    success: true,
    message: 'Your enquiry has been received by MacroLab Admissions & Institutional Desk.',
    referenceId: enquiry.id,
    timestamp: enquiry.timestamp,
    honestNotice:
      'MacroLab representative from Belagavi, Karnataka will review your inquiry. You may also directly reach us at contact@macrolab.net.in.',
  });
});

/**
 * Configure OpenAI SDK with universal provider support.
 * Reads credentials from .env:
 * - OPENAI_API_KEY: Any OpenAI-compatible provider key (OpenAI, OpenRouter, Groq, DeepSeek, Together, etc.)
 * - OPENAI_BASE_URL: Custom endpoint URL (e.g. https://openrouter.ai/api/v1, https://api.groq.com/openai/v1)
 * - OPENAI_MODEL: Custom model ID (e.g. gpt-4o, gpt-4o-mini, deepseek-chat, llama-3.3-70b-versatile)
 * - Fallback: GEMINI_API_KEY via Google's OpenAI-compatible endpoint
 */
function resolveOpenAIClient(): { client: OpenAI; model: string; providerName: string } {
  const openaiApiKey = process.env.OPENAI_API_KEY;
  const customBaseURL = process.env.OPENAI_BASE_URL;
  const configuredModel = process.env.OPENAI_MODEL;
  const geminiApiKey = process.env.GEMINI_API_KEY;

  if (openaiApiKey && openaiApiKey !== 'your-api-key') {
    const client = new OpenAI({
      apiKey: openaiApiKey,
      baseURL: customBaseURL || undefined,
    });

    let defaultModel = 'gpt-4o';
    if (customBaseURL) {
      if (customBaseURL.includes('groq')) defaultModel = 'llama-3.3-70b-versatile';
      else if (customBaseURL.includes('deepseek')) defaultModel = 'deepseek-chat';
      else if (customBaseURL.includes('openrouter')) defaultModel = 'openai/gpt-4o';
    }

    const model = configuredModel || defaultModel;
    const providerName = customBaseURL
      ? `OpenAI SDK [${new URL(customBaseURL).hostname}]`
      : 'OpenAI Official API';

    return { client, model, providerName };
  }

  // Fallback to Gemini OpenAI-compatible gateway if GEMINI_API_KEY is present
  if (geminiApiKey) {
    const client = new OpenAI({
      apiKey: geminiApiKey,
      baseURL: 'https://generativelanguage.googleapis.com/v1beta/openai/',
    });
    const model = configuredModel || 'gemini-3.8-flash';
    return { client, model, providerName: 'OpenAI SDK (Google Gemini OpenAI Gateway)' };
  }

  throw new Error(
    'No valid AI credentials found in .env. Please set OPENAI_API_KEY (with optional OPENAI_BASE_URL / OPENAI_MODEL) or GEMINI_API_KEY.'
  );
}

// AI Program, Curriculum & Technical Advisor Chat using OpenAI SDK
app.post('/api/advisor', async (req: Request, res: Response) => {
  try {
    const { query, context, messages: clientMessages } = req.body;

    if (!query && (!clientMessages || clientMessages.length === 0)) {
      return res.status(400).json({ error: 'Query or messages are required.' });
    }

    const { client, model, providerName } = resolveOpenAIClient();

    const systemPrompt = `You are the Lead Systems Architect & Academic Curriculum Director at MacroLab (based in Belagavi, Karnataka, India; website: https://macrolab.net.in).

MacroLab's mission is "Building the next generation of technology talent."
It operates across two primary business verticals:
1. Edverse: Institutional coding education for schools (K-12 computational thinking, logic, Python, web) and undergraduate colleges (data structures, full-stack, foundational algorithms, faculty enablement FDP).
2. MacroLab Advanced Technology Programs:
   - LLM Engineer (Large language models, prompt engineering, RAG, AI application development, model integration and evaluation)
   - Agentic AI (AI agents, tool calling, orchestration, workflows, multi-agent systems and automation)
   - AI-Cloud Engineer (Cloud architecture, AI deployment, infrastructure, scalable AI applications and cloud services)
   - AI-Cloud Data Engineer (Data engineering, ETL/ELT, data pipelines, cloud data platforms, data processing and AI-ready data architecture)
   - AI-DevOps Engineer (CI/CD, containerization, cloud infrastructure, infrastructure as code, observability and AI-powered DevOps)

Also provides online/offline workshops, hands-on bootcamps, and industry-oriented internships in Belagavi and across Karnataka.

Task:
Respond authoritatively to institutional leaders, professors, students, and engineers seeking guidance on technology adoption, syllabus design, student prerequisites, or curriculum planning.
Provide deeply structured, practical, industry-grounded answers. Avoid fluffy buzzwords.
State clearly that MacroLab customizes curricula to institutional baseline needs. Do not invent fake placement promises, fake pricing, or fabricated dates.`;

    // Construct messages payload for OpenAI SDK
    const conversationMessages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }> = [
      { role: 'system', content: systemPrompt },
    ];

    if (context) {
      conversationMessages.push({
        role: 'system',
        content: `Context: ${context}`,
      });
    }

    if (Array.isArray(clientMessages) && clientMessages.length > 0) {
      for (const m of clientMessages) {
        if (m.role === 'user' || m.role === 'assistant') {
          conversationMessages.push({
            role: m.role,
            content: m.content,
          });
        }
      }
    }

    if (query && (!clientMessages || clientMessages[clientMessages.length - 1]?.content !== query)) {
      conversationMessages.push({ role: 'user', content: query });
    }

    console.log(`[OpenAI SDK Request] Provider: ${providerName}, Model: ${model}`);

    const completion = await client.chat.completions.create({
      model,
      messages: conversationMessages,
      temperature: 0.7,
    });

    const reply = completion.choices[0]?.message?.content || 'No response returned from provider.';

    return res.status(200).json({
      success: true,
      advice: reply,
      modelUsed: model,
      provider: providerName,
      sdk: 'OpenAI SDK (Universal Provider Support)',
    });
  } catch (err: any) {
    console.error('OpenAI SDK Advisor Error:', err);
    return res.status(500).json({
      error:
        err.message ||
        'An error occurred while generating curriculum recommendations. Please check your AI provider credentials.',
    });
  }
});

// Configure Vite middleware in development or static serving in production
async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(port, () => {
    console.log(`MacroLab server running on port ${port} (mode: ${isProd ? 'production' : 'development'})`);
  });
}

startServer();
