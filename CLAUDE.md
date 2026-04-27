# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Run in development (no build step needed)
npm run dev

# Build to dist/
npm run build

# Run built output
npm start
```

## Environment

Copy `.env.example` to `.env` and set `ANTHROPIC_API_KEY` before running.

## Project Structure

```
src/
  index.ts            # Entry point
  agents/
    index.ts          # Re-exports
    base-agent.ts     # BaseAgent abstract class (extend to create agents)
  skills/
    index.ts          # Re-exports
    base-skill.ts     # BaseSkill abstract class (extend to create skills)
  tools/              # Tool implementations passed to agents
  prompts/            # System prompts and prompt templates
```

## SDK Usage

This project uses `@anthropic-ai/sdk`. Default model: `claude-opus-4-7`.

- Always use `thinking: { type: "adaptive" }` for multi-step reasoning tasks
- Use streaming (`client.messages.stream`) for long outputs; call `.finalMessage()` to get the complete response
- Narrow `response.content` blocks by `block.type` before accessing `.text` (TypeScript requires this)
- Use `output_config: { effort: "high" }` for agentic tasks; `"xhigh"` for coding/long-horizon work
- Tool inputs must be parsed with `JSON.parse()` — never raw string match

## Multi-Agent Patterns

- Each agent lives in `src/agents/` and exports a typed run function
- Tools shared across agents go in `src/tools/`
- For parallel agent execution, use `Promise.all()` over independent agent calls
- Pass conversation history explicitly — the API is stateless
