# Doctor MCP Server

Standalone MCP server foundation for doctor scheduling and availability.

This service is built with Node.js and Express.js, connects to an existing MySQL database, and exposes base MCP-style endpoints for future tool registration.

## What is included

- Express application bootstrap
- Environment validation
- MySQL connection pool
- Centralized error handling
- Stub endpoints for tool discovery and invocation

## Project structure

```text
mcp-server/
├── src/
│   ├── db/
│   ├── config/
│   ├── app.js
│   ├── server.js
│   └── routes/
├── .env
├── package.json
└── README.md
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Configure environment variables in `.env`.

3. Replace the placeholder MySQL values with your real database credentials before starting the server.

4. Start the server:

```bash
npm run dev
```

## Environment variables

- `NODE_ENV` - Application environment.
- `PORT` - HTTP port for the Express server.
- `DB_HOST` - MySQL host.
- `DB_PORT` - MySQL port.
- `DB_USER` - MySQL user.
- `DB_PASSWORD` - MySQL password.
- `DB_NAME` - MySQL database name.
- `DB_CONNECTION_LIMIT` - MySQL pool size.

## Base endpoints

- `GET /` - Returns a simple status response and the available entry points.
- `GET /assistant/prompt` - Returns the base MCP medical assistant prompt and output format.
- `POST /assistant/prompt` - Builds a runtime prompt bundle from retrieved documents and tool results.
- `GET /tools/list` - Returns the registered doctor scheduling tools.
- `POST /tools/call` - Executes a registered tool by name.

## Notes

- The server validates the database connection on startup.
- No tools are registered yet.
- No LLM integration is included.
