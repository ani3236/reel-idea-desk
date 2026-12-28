// Serves index.html and the idea library's MCP server at /api/mcp. The MCP server answers statelessly over
// Streamable HTTP, one server and transport per request, as in the AI Connect web components example.

import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';
import { FIND_IDEAS, IDEA_TOOLS, findIdeas } from './ideas.mjs';
import { prepareMcp } from './cors.mjs';

const PORT = Number(process.env.PORT ?? 7108);
// The sites that may call this server from another origin, separated by commas, or *. Empty while the page and the
// server share one origin.
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN ?? '';

function ideaServer() {
  const server = new Server({ name: 'reel-idea-desk', version: '0.1.0' }, { capabilities: { tools: {} } });
  server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools: IDEA_TOOLS }));
  server.setRequestHandler(CallToolRequestSchema, async ({ params }) => {
    if (params.name !== FIND_IDEAS) {
      return { isError: true, content: [{ type: 'text', text: `Unknown tool ${params.name}` }] };
    }
    const found = findIdeas(params.arguments ?? {});
    if ('error' in found) {
      return { isError: true, content: [{ type: 'text', text: found.error }] };
    }
    return { content: [{ type: 'text', text: JSON.stringify(found.ideas) }] };
  });
  return server;
}

async function handleMcp(request, response) {
  if (prepareMcp(request, response, ALLOWED_ORIGIN)) {
    return;
  }
  const server = ideaServer();
  const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });
  response.on('close', () => {
    void transport.close();
    void server.close();
  });
  await server.connect(transport);
  await transport.handleRequest(request, response);
}

async function handlePage(response) {
  const page = await readFile(new URL('./index.html', import.meta.url));
  response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }).end(page);
}

createServer((request, response) => {
  const { pathname } = new URL(request.url ?? '/', 'http://localhost');
  const handled = pathname === '/api/mcp' ? handleMcp(request, response) : handlePage(response);
  handled.catch((error) => {
    console.error(error);
    response.writeHead(500).end();
  });
}).listen(PORT, () => console.log(`Reel Idea Desk on http://localhost:${PORT}`));
