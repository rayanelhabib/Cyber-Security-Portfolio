#!/usr/bin/env node
/**
 * Generate hero image using Nano Banana MCP server.
 * Usage: set NANOBANANA_API_KEY=your_key then: node generate-hero-image.js
 */
const { spawn } = require("child_process");
const path = require("path");

const prompt = `A stunning abstract studio hero image for a creative portfolio website. Dark moody background with vibrant magenta and cyan neon light rays radiating from center. Subtle geometric shapes floating in space. Cinematic volumetric lighting. 3D depth. Minimalist composition. Premium editorial aesthetic. Ultra-detailed, 8k quality. Digital art, photorealistic.`;

const mcpServerPath = path.join(
  require("os").homedir(),
  "Downloads",
  "nanobanana",
  "mcp-server"
);

const request = {
  jsonrpc: "2.0",
  id: 1,
  method: "tools/call",
  params: {
    name: "generate_image",
    arguments: {
      prompt,
      outputCount: 4,
      styles: ["photorealistic", "modern"],
      variations: ["color-palette", "mood"],
      preview: true,
    },
  },
};

console.log("🎨 Generating hero images with Nano Banana...");
console.log(`Prompt: ${prompt.substring(0, 60)}...`);
console.log("");

// Start MCP server and send request
const server = spawn("node", ["dist/index.js"], {
  cwd: mcpServerPath,
  stdio: ["pipe", "pipe", "inherit"],
});

let response = "";

server.stdout.on("data", (data) => {
  response += data.toString();
  try {
    const parsed = JSON.parse(response);
    if (parsed.result) {
      console.log("✅ Hero images generated successfully!");
      console.log("Check ./nanobanana-output/ for the generated images.");
      server.stdin.end();
    }
  } catch {}
});

server.stdin.write(JSON.stringify(request) + "\n");

setTimeout(() => {
  server.kill();
  console.log("⏱️  Timeout reached. If no images appeared, check your API key.");
  console.log("Set: export NANOBANANA_API_KEY=your_gemini_api_key");
}, 30000);
