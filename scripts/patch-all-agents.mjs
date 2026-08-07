const companyId = "3cf63060-7057-43fa-b10a-85454c2ab0a7";

const agentsRes = await fetch(`http://localhost:3100/api/companies/${companyId}/agents`);
const agents = await agentsRes.json();

console.log(`Updating ${agents.length} agents for company ${companyId}...`);

for (const agent of agents) {
  if (agent.name === "Reflection Coach" || agent.name === "Summarizer") continue;

  const currentConfig = agent.adapterConfig || {};
  const newConfig = {
    ...currentConfig,
    engine: "cli",
    command: "claude",
    model: "auto/best-coding",
    timeoutSec: 600,
    env: {
      ...(currentConfig.env || {}),
      ANTHROPIC_API_KEY: "sk-6b1442734f97ac8b-4c616a-5b66b0f0",
      ANTHROPIC_BASE_URL: "https://agent.waaicalls.com/v1"
    }
  };

  const res = await fetch(`http://localhost:3100/api/agents/${agent.id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      status: "active",
      errorReason: null,
      adapterConfig: newConfig
    })
  });
  const updated = await res.json();
  console.log(`Updated ${agent.name} (${agent.title}): status=${updated.status}, errorReason=${updated.errorReason}`);
}
