const { app } = require('./app');
const { env } = require('./config/env');
const { verifyDatabaseConnection } = require('./db/pool');

async function startServer() {
  await verifyDatabaseConnection();

  app.listen(env.PORT, () => {
    console.log(`Doctor MCP server listening on port ${env.PORT}`);
  });
}

startServer().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
