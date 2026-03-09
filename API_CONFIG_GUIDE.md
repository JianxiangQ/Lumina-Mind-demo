# Lumina Mind - API Configuration Guide

← [返回 README](./README.md)

## 新功能说明

Settings 页面已更新，现在支持任何 OpenAI 兼容的 API 端点。

## 配置说明

### 字段说明

1. **Base URL**: API 的 Base URL
   - OpenAI: `https://api.openai.com/v1`
   - OpenRouter: `https://openrouter.ai/api/v1`
   - Ollama (本地): `http://localhost:11434/v1`
   - 智谱 AI: `https://open.bigmodel.cn/api/paas/v4`

2. **API Key**: 您的 API 密钥
   - 存储在浏览器本地，不会发送到我们的服务器

3. **Model**: 模型名称
   - OpenAI: `gpt-4o-mini`, `gpt-4`, `gpt-3.5-turbo`
   - Anthropic: `claude-3-haiku-20240307`, `claude-3-sonnet-20240229`
   - 智谱: `glm-4-flash`, `glm-4`, `glm-3-turbo`
   - Ollama: `llama2`, `mistral`, `qwen` 等

## 配置示例

### 方案 1: 使用智谱 AI（推荐中国用户）
```
Base URL: https://open.bigmodel.cn/api/paas/v4
API Key: [您的智谱 API Key]
Model: glm-4-flash
```

### 方案 2: 使用 OpenRouter（全球可用）
```
Base URL: https://openrouter.ai/api/v1
API Key: [您的 OpenRouter API Key]
Model: openai/gpt-4o-mini 或 anthropic/claude-3-haiku
```

### 方案 3: 使用 Ollama（本地运行，无需网络）
1. 安装 Ollama: https://ollama.com
2. 启动 Ollama 服务: `ollama serve`
3. 拉取模型: `ollama pull llama2` 或 `ollama pull qwen`
4. 配置:
```
Base URL: http://localhost:11434/v1
API Key: (可留空，Ollama 不需要)
Model: llama2 或 qwen
```

### 方案 4: 使用 OpenAI（需要 VPN 或海外网络）
```
Base URL: https://api.openai.com/v1
API Key: [您的 OpenAI API Key]
Model: gpt-4o-mini
```

## 测试步骤

1. 访问 http://localhost:3000/settings
2. 填写 Base URL、API Key 和 Model
3. 点击 "Save Settings"
4. 访问 http://localhost:3000/generate
5. 粘贴一段学习材料（如："光合作用是将光能转化为化学能的过程..."）
6. 选择要生成的卡片数量
7. 点击 "Generate Flashcards"
8. 如果成功，会显示 "Successfully generated X flashcards!"
9. 访问 http://localhost:3000/cards 查看生成的卡片

## 常见问题

### Q: 显示 "Failed to connect to API endpoint"
A: 检查以下几点：
- Base URL 是否正确（注意要包含 `/v1` 或 `/v4` 等版本号）
- API Key 是否有效
- 网络是否能访问该端点（国内访问 OpenAI 需要 VPN）
- 如果使用 Ollama，确保服务已启动

### Q: 显示 "API error (401): Unauthorized"
A: API Key 无效或已过期，请检查并重新输入

### Q: 显示 "Failed to parse AI response"
A: 模型返回了非 JSON 格式的响应，尝试换其他模型

### Q: 生成速度很慢
A: 取决于您使用的模型和服务器位置，本地 Ollama 模型通常最快

## 注意事项

- 所有 API 密钥仅存储在浏览器本地，不会上传到任何服务器
- 数据通过您的网络直接发送到 AI 提供商
- 建议在国内使用智谱 AI 或 OpenRouter
- 本地 Ollama 不需要网络连接，完全免费
