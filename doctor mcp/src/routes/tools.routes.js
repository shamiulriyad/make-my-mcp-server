const express = require('express');
const { z } = require('zod');
const { callTool, listTools } = require('../services/mcpToolService');

const router = express.Router();

const toolsCallRequestSchema = z.object({
  name: z.string().min(1),
  arguments: z.record(z.any()).default({})
}).strict();

router.get('/tools/list', (_req, res) => {
  res.status(200).json({
    tools: listTools()
  });
});

router.post('/tools/call', async (req, res, next) => {
  try {
    const payload = toolsCallRequestSchema.parse(req.body);
    const result = await callTool(payload.name, payload.arguments);

    res.status(200).json({
      success: true,
      tool: payload.name,
      content: result
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
