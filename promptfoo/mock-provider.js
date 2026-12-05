// Promptfoo custom JavaScript provider.
// This provider deliberately simulates an LLM locally: no API key, network,
// or external model is used during evaluation.
import mockProvider from "../src/mock-llm.js";

export default {
  id: "mock-llm",
  callApi(prompt, options, context) {
    return mockProvider.callApi(prompt, options, context);
  }
};
