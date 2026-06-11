# Copilot Instructions

This repository contains a standalone Node.js and Express.js MCP server for doctor scheduling and availability.

## Current scope

- Keep the project focused on the HTTP server foundation and MySQL connection only.
- Do not add LLM integration yet.
- Do not implement actual MCP tools until the database-backed tool contracts are defined.

## Project conventions

- Use CommonJS modules for consistency with the current scaffold.
- Keep configuration in `src/config`.
- Keep database access in `src/db`.
- Keep route handlers in `src/routes`.
- Keep errors centralized in middleware.

## MCP references

- MCP TypeScript SDK docs: https://ts.sdk.modelcontextprotocol.io/
- MCP SDK FAQ and examples: https://github.com/modelcontextprotocol/typescript-sdk/tree/main/examples/server-quickstart/
- MCP docs: https://modelcontextprotocol.io/

## Implementation notes

- Validate environment variables at startup.
- Fail fast when the MySQL connection cannot be established.
- Prefer small, focused route handlers and reusable error middleware.
