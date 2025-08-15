import { call } from "@copilotkit/call";
import { tool } from "@copilotkit/core";

/**
 * Define a simple search tool that will be executed by CopilotKit. In a real
 * deployment this tool should call into your LangGraph pipeline to perform
 * searches on the web and return structured results. Here we simply
 * perform a fetch against the Next.js API route `/api/search` as a stand-in.
 */
export const webSearchTool = tool({
  name: "web_search",
  description: "Search the web for up‑to‑date information on visas, citizenship, asylum, and country profiles.",
  parameters: {
    type: "object",
    properties: {
      query: { type: "string", description: "The search query" },
      category: { type: "string", description: "The search category" },
    },
    required: ["query", "category"],
  },
  // NOTE: In a real implementation this function could call your LangGraph
  // pipeline. For now we'll just defer to the built‑in API route.
  implementation: async ({ query, category }: { query: string; category: string }) => {
    const res = await fetch(`/api/search?query=${encodeURIComponent(query)}&category=${encodeURIComponent(category)}`);
    if (!res.ok) {
      throw new Error(`Search failed with status ${res.status}`);
    }
    const data = await res.json();
    return data;
  },
});

/**
 * Perform a search using CopilotKit and the webSearchTool. This helper wires
 * everything together so that pages can simply call `searchCopilot` to fetch
 * results. See: https://docs.copilotkit.ai for more details.
 */
export async function searchCopilot(query: string, category: string) {
  const results = await call([webSearchTool], {
    name: "search",
    args: { query, category },
  });
  return results;
}