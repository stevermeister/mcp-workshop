npx @modelcontextprotocol/inspector npx tsx index.ts 



{
  "mcpServers": {
    "pizza-mcp-fastmcp": {
      "command": "npx",
      "args": ["tsx", "/Users/stevermeister/workspace/sandbox/mcp-workshop/fastmcp-pizza/index.ts"]
    },
    "sdk-pizza": {
      "command": "npx",
      "args": ["tsx", "/Users/stevermeister/workspace/sandbox/mcp-workshop/sdk-pizza/index.ts"]
    },
    "pizza-app": {
      "type": "streamable-http",
      "url": "https://exosmotic-laurence-unattacked.ngrok-free.app/mcp" <-- will not work with manual config with Claude, you need to put it via UI
    }
  }
}