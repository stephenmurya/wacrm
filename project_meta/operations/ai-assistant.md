# AI assistant

Each Tethr account has its own AI settings: **Settings → AI Assistant**.
The key is stored encrypted with `ENCRYPTION_KEY`. There is no global AI
key.

## Providers

| Provider setting | Use for |
|---|---|
| OpenAI | An OpenAI key |
| Anthropic | An Anthropic key |
| **OpenAI-compatible API** | **OpenRouter**, Groq, Together, a local Ollama: anything that speaks the OpenAI chat format |

### OpenRouter (our default choice)

- Provider: **OpenAI-compatible API**
- Base URL: `https://openrouter.ai/api/v1` (Tethr adds
  `/chat/completions` itself)
- API key: the OpenRouter key
- Model: an OpenRouter model ID, for example `anthropic/claude-sonnet-4.5`
  or `openai/gpt-4o-mini`

Code: `src/lib/ai/providers/openai-compatible.ts`. Supported since
migration 046.

## What it powers

- **Drafted replies** in the inbox: one click, and a person sends it.
- **Auto-reply bot**: answers on its own, with a per-conversation cap, and
  hands over to a person.
- **Knowledge base**: FAQs, prices and policies the AI answers from.

## Costs and keys

If we use **our** OpenRouter key for clients, all their AI usage is billed
to us. Price that into the plan, or have the client bring their own key.

The knowledge base's smarter search (finding answers by meaning) needs a
separate embeddings key; today that's an OpenAI key. Without it, it falls
back to keyword search, which works fine for FAQs and price lists.
