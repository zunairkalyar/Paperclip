const agentId = "ea86da60-25d4-42eb-9de2-bc9c8666a5c6";

const res = await fetch(`http://localhost:3100/api/agents/${agentId}`, {
  method: "PATCH",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    status: "active",
    adapterType: "claude_local",
    errorReason: null,
    adapterConfig: {
      engine: "cli",
      command: "claude",
      model: "auto/best-coding",
      paperclipSkillSync: { desiredSkills: [] },
      env: {
        ANTHROPIC_API_KEY: "sk-6b1442734f97ac8b-4c616a-5b66b0f0",
        ANTHROPIC_BASE_URL: "https://agent.waaicalls.com/v1"
      }
    }
  })
});
const data = await res.json();
console.log("Agent update with explicit ANTHROPIC env result:", data);
