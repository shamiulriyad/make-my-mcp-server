const express = require('express');
const { z } = require('zod');
const { baseAssistantPrompt, buildAssistantPrompt } = require('../config/assistantPrompt');

const router = express.Router();

const assistantPromptRequestSchema = z.object({
  userQuestion: z.string().trim().optional(),
  retrievedDocuments: z.array(z.any()).default([]),
  toolResults: z.array(z.any()).default([])
}).strict();

router.get('/', (_req, res) => {
  res.status(200).json({
    service: 'doctor-mcp-server',
    status: 'ok',
    routes: {
      assistant_prompt: '/assistant/prompt',
      tools_list: '/tools/list',
      tools_call: '/tools/call'
    }
  });
});

router.get('/assistant/prompt', (_req, res) => {
  res.status(200).json(baseAssistantPrompt);
});

router.post('/assistant/prompt', (req, res, next) => {
  try {
    const payload = assistantPromptRequestSchema.parse(req.body);
    res.status(200).json(buildAssistantPrompt(payload));
  } catch (error) {
    next(error);
  }
});

module.exports = router;