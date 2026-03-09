# Lumina Mind - API Configuration Guide

← [Back to README](./README.md)

## New Features

The Settings page has been updated to support any OpenAI-compatible API endpoint.

## Configuration Guide

### Field Descriptions

1. **Base URL**: API Base URL
   - OpenAI: `https://api.openai.com/v1`
   - OpenRouter: `https://openrouter.ai/api/v1`
   - Ollama (local): `http://localhost:11434/v1`
   - Zhipu AI: `https://open.bigmodel.cn/api/paas/v4`

2. **API Key**: Your API key
   - Stored locally in browser, never sent to our servers

3. **Model**: Model name
   - OpenAI: `gpt-4o-mini`, `gpt-4`, `gpt-3.5-turbo`
   - Anthropic: `claude-3-haiku-20240307`, `claude-3-sonnet-20240229`
   - Zhipu: `glm-4-flash`, `glm-4`, `glm-3-turbo`
   - Ollama: `llama2`, `mistral`, `qwen`, etc.

## Configuration Examples

### Option 1: Use Zhipu AI (Recommended for users in China)
```
Base URL: https://open.bigmodel.cn/api/paas/v4
API Key: [Your Zhipu API Key]
Model: glm-4-flash
```

### Option 2: Use OpenRouter (Global availability)
```
Base URL: https://openrouter.ai/api/v1
API Key: [Your OpenRouter API Key]
Model: openai/gpt-4o-mini or anthropic/claude-3-haiku
```

### Option 3: Use Ollama (Local, no network required)
1. Install Ollama: https://ollama.com
2. Start Ollama service: `ollama serve`
3. Pull a model: `ollama pull llama2` or `ollama pull qwen`
4. Configure:
```
Base URL: http://localhost:11434/v1
API Key: (leave empty, Ollama doesn't require a key)
Model: llama2 or qwen
```

### Option 4: Use OpenAI (Requires VPN or overseas network)
```
Base URL: https://api.openai.com/v1
API Key: [Your OpenAI API Key]
Model: gpt-4o-mini
```

## Testing Steps

1. Visit http://localhost:3000/settings
2. Fill in Base URL, API Key, and Model
3. Click "Save Settings"
4. Visit http://localhost:3000/generate
5. Paste study material (e.g., "Photosynthesis is the process of converting light energy into chemical energy...")
6. Select the number of cards to generate
7. Click "Generate Flashcards"
8. If successful, you'll see "Successfully generated X flashcards!"
9. Visit http://localhost:3000/cards to view generated cards

## Common Issues

### Q: Shows "Failed to connect to API endpoint"
A: Check the following:
- Is the Base URL correct (note to include `/v1` or `/v4` version number)?
- Is the API Key valid?
- Can you access the endpoint from your network (OpenAI requires VPN in China)?
- If using Ollama, make sure the service is running

### Q: Shows "API error (401): Unauthorized"
A: The API Key is invalid or expired. Please check and re-enter.

### Q: Shows "Failed to parse AI response"
A: The model returned non-JSON format. Try a different model.

### Q: Generation is very slow
A: Depends on the model and server location. Local Ollama models are typically fastest.

## Important Notes

- All API keys are stored locally in the browser and never uploaded to any server
- Data is sent directly to your configured AI provider via your network
- We recommend using Zhipu AI or OpenRouter for users in China
- Local Ollama requires no network connection and is completely free
