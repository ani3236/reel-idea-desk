# Reel Idea Desk

A small page for creators, built with [AI Connect](https://github.com/tensorpass/aiconnect) by TensorPass. You tell the chat your niche and the kind of reel you like to shoot, and it suggests ideas from a library of twelve reel ideas, each with its opening hook, the shots to film and why it tends to work.

The chat runs on the visitor's own AI account through AI Wallet, so the page holds no API key and pays nothing per answer. The ideas live on the page's own MCP server, which the chat reads with one tool, `find_reel_ideas`.

## Why I made it

I work in brand and content marketing and run a creator account, and the question I hear most from other creators is "what do I post this week?". AI Connect fits that question well: a creator's own ChatGPT, Claude or Gemini does the thinking, and the site only supplies the ideas it trusts.

## Run it

```bash
npm install
npm start
```

The page is at http://localhost:7108. Connect an AI account in AI Wallet, then ask for a reel idea. The tests run with `npm test`.

## How it is built

The project follows the plain HTML example in `examples/web-components` of the AI Connect repository.

| File | What it does |
|---|---|
| `index.html` | The page, the script tag and the `<aiconnect-chat>` element with its system prompt, suggestions and tool label |
| `server.mjs` | Serves the page and the MCP server at `/api/mcp` over Streamable HTTP |
| `ideas.mjs` | The twelve ideas and the `find_reel_ideas` tool, which filters by niche and format |
| `ideas.test.mjs` | Tests for the search and its error messages |
| `cors.mjs` | The answers to a browser on another origin, taken from the AI Connect example |

The niches are beauty, fashion, food, lifestyle, tech and travel. The formats are carousel, POV, talking head, transition and voiceover. A word outside these gets an error message that the model reads and corrects.

## Licence

Apache License 2.0, like AI Connect. `cors.mjs` is adapted from the AI Connect web components example.

Made by Anishi Gupta, with help from Claude Opus 5.5.
