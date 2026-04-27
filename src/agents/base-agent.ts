import Anthropic from "@anthropic-ai/sdk";

export interface AgentConfig {
  name: string;
  systemPrompt: string;
  model?: string;
  maxTokens?: number;
}

export interface AgentMessage {
  role: "user" | "assistant";
  content: string;
}

export abstract class BaseAgent {
  protected client: Anthropic;
  protected config: AgentConfig;
  protected history: AgentMessage[] = [];

  constructor(config: AgentConfig) {
    this.client = new Anthropic();
    this.config = {
      model: "claude-opus-4-7",
      maxTokens: 16000,
      ...config,
    };
  }

  async run(userMessage: string): Promise<string> {
    this.history.push({ role: "user", content: userMessage });

    const response = await this.client.messages.create({
      model: this.config.model!,
      max_tokens: this.config.maxTokens!,
      system: this.config.systemPrompt,
      messages: this.history,
    });

    const text = response.content
      .filter((b): b is Anthropic.TextBlock => b.type === "text")
      .map((b) => b.text)
      .join("");

    this.history.push({ role: "assistant", content: text });
    return text;
  }

  clearHistory() {
    this.history = [];
  }
}
