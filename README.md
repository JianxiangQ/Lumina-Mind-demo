# Lumina Mind 🧠

一个基于 AI 的间隔重复闪卡学习系统，帮助你将知识转化为长期记忆。

> **⚠️ 注意**: 当前版本为 Demo，核心功能可用，部分高级功能仍在开发中。

## ✨ 功能特点

### 已实现
- **📝 闪卡管理**: 创建、查看和删除学习卡片
- **🤖 AI 自动生成**: 粘贴文本，一键生成问答闪卡
- **🔄 间隔重复**: 基于 SM-2 算法的智能复习调度
- **🔐 BYOK 模式**: 自带 API Key，支持 OpenAI、智谱、OpenRouter、Ollama 等
- **💾 本地优先**: 所有数据保存在本地 SQLite 数据库
- **📦 数据备份**: JSON 格式导出/导入

### 计划中
- 闪卡编辑功能
- CSV 格式备份
- 标签过滤和搜索
- 完整的桌面应用体验（Electron）
- 递归学习（AI 深度解释）

## 🚀 快速开始

### 环境要求
- [Node.js](https://nodejs.org/) >= 18.0
- [npm](https://www.npmjs.com/) >= 9.0

### 安装步骤

```bash
# 1. 克隆仓库
git clone https://github.com/yourusername/lumina-mind.git
cd lumina-mind

# 2. 安装依赖
npm install

# 3. 启动开发服务器
npm run dev
```

启动后访问 http://localhost:3000

## 🔧 配置 AI

首次使用前需要配置 LLM API：

1. 打开应用，点击"Settings"
2. 填写 API 配置：
   - **Base URL**: API 端点地址
   - **API Key**: 你的 API 密钥
   - **Model**: 模型名称

**推荐配置（中国用户）**:
```
Base URL: https://open.bigmodel.cn/api/paas/v4
Model: glm-4-flash
```

更多配置选项和详细说明，请查看 [API 配置指南](./API_CONFIG_GUIDE.md)。

## 📖 使用指南

### 创建闪卡
1. 进入 **Cards** 页面
2. 点击 "New Card" 按钮
3. 填写问题和答案
4. 添加标签（可选），用逗号分隔
5. 选择难度级别
6. 点击 "Create Card"

### AI 生成闪卡
1. 进入 **Generate** 页面
2. 粘贴学习材料（如：课堂笔记、文章段落）
3. 选择生成数量（1-20张）
4. 点击 "Generate Flashcards"
5. 生成的卡片会自动保存到卡片库

**提示**: 粘贴的文本越长，生成的卡片质量越高。建议每次生成 5-10 张。

### 复习闪卡
1. 进入 **Review** 页面
2. 系统会显示今天需要复习的卡片
3. 查看问题，思考答案
4. 点击 "Show Answer" 显示答案
5. 根据记忆程度选择评分：
   - **Again**: 完全忘记 - 重置进度
   - **Hard**: 勉强想起 - 小幅增加间隔
   - **Good**: 正常想起 - 标准间隔
   - **Easy**: 轻松想起 - 大幅增加间隔

### 数据备份
1. 进入 **Backup** 页面
2. 点击 "Export All Cards" 下载 JSON 备份文件
3. 需要恢复时，选择备份文件并点击导入

**建议**: 定期备份数据，避免意外丢失。

## 🏗️ 技术架构

Lumina Mind 采用 Monorepo 架构：

```
packages/
├── core/       # 业务逻辑（SM-2 算法、AI 生成）
├── server/     # Express.js 后端 API
├── web/        # Next.js 前端界面
└── electron/   # 桌面端支持（实验性）
```

详细架构说明、数据流设计和路线图，请查看 [架构文档](./ARCHITECTURE.md)。

## 🗺️ 路线图

### 近期计划
- [ ] 闪卡编辑功能
- [ ] 卡片归档（掌握后自动归档）
- [ ] CSV 导入/导出
- [ ] 标签过滤和搜索

### 中期目标
- [ ] 完整的 Electron 桌面体验
- [ ] API 密钥安全存储
- [ ] PDF 文件导入
- [ ] 离线模式

### 远景规划
- [ ] 递归学习（AI 深度对话）
- [ ] 学习统计和分析
- [ ] 移动端支持
- [ ] 云同步（可选）

## 🛠️ 开发

```bash
# 启动开发模式（同时运行 server + web）
npm run dev

# 构建生产版本
npm run build

# 类型检查
npm run typecheck
```

开发模式会同时启动：
- Express Server: http://localhost:3001
- Next.js App: http://localhost:3000

## 📝 数据存储

所有数据保存在本地：
- **数据库**: `~/.lumina-mind/flashcards.db` (SQLite)
- **API 设置**: 浏览器 LocalStorage
- **备份文件**: 用户指定的下载位置

**隐私说明**: 你的数据完全由你控制，不会上传到任何服务器。AI 生成时，文本只发送给你配置的 API 提供商。

## 🤝 贡献

欢迎提交 Issue 和 PR！

如果你发现 bug 或有新功能建议，请先查看 [Issues](https://github.com/yourusername/lumina-mind/issues) 是否已有相关讨论。

## 📄 许可证

MIT License - 详见 [LICENSE](./LICENSE) 文件

---

<p align="center">Made with ❤️ for lifelong learners</p>
