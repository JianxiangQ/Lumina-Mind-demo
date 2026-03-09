# Lumina Mind 🧠

An AI-powered spaced repetition flashcard learning system designed to transform knowledge into long-term memory.

> **⚠️ Note**: This is a Demo version is developed using OpenCode and GLM-4.7, serves as a learning resource for the agentic coding development workflow. Core features are available, but some features are still under development.

## ✨ Features

### Implemented
- **📝 Card Management**: Create, view, and delete flashcards
- **🤖 AI Generation**: Paste text to generate Q&A flashcards automatically
- **🔄 Spaced Repetition**: Smart review scheduling based on SM-2 algorithm
- **🔐 BYOK Mode**: Bring your own API key, supports OpenAI, Zhipu, OpenRouter, Ollama, and more
- **💾 Local-First**: All data stored locally in SQLite database
- **📦 Data Backup**: Export/Import data in JSON format

### Planned
- Card editing functionality
- CSV format support
- Tag filtering and search
- Complete desktop experience (Electron)

## 🚀 Quick Start

### Requirements
- [Node.js](https://nodejs.org/) >= 18.0
- [npm](https://www.npmjs.com/) >= 9.0

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/lumina-mind.git
cd lumina-mind

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Access http://localhost:3000 after starting

## 🔧 Configure AI

Before first use, you need to configure your LLM API:

1. Open the app and click "Settings"
2. Fill in API configuration:
   - **Base URL**: API endpoint address
   - **API Key**: Your API key
   - **Model**: Model name

**Recommended Configuration (for users in China)**:
```
Base URL: https://open.bigmodel.cn/api/paas/v4
Model: glm-4-flash
```

For more configuration options and detailed instructions, see [API Configuration Guide](./API_CONFIG_GUIDE.md).

## 📖 Usage Guide

### Create Flashcards
1. Go to **Cards** page
2. Click "New Card" button
3. Fill in question and answer
4. Add tags (optional), separated by commas
5. Select difficulty level
6. Click "Create Card"

### AI Generate Flashcards
1. Go to **Generate** page
2. Paste study material (e.g., lecture notes, article excerpts)
3. Select number of cards to generate (1-20)
4. Click "Generate Flashcards"
5. Generated cards will be automatically saved to your card library

**Tip**: Longer text produces better quality cards. We recommend generating 5-10 cards at a time.

### Review Flashcards
1. Go to **Review** page
2. System will show cards due for review today
3. View the question and think about the answer
4. Click "Show Answer" to reveal the answer
5. Select a rating based on your recall:
   - **Again**: Completely forgot - reset progress
   - **Hard**: Remembered with difficulty - slightly increase interval
   - **Good**: Remembered correctly - standard interval
   - **Easy**: Remembered instantly - significantly increase interval

### Data Backup
1. Go to **Backup** page
2. Click "Export All Cards" to download JSON backup file
3. To restore, select the backup file and click Import

**Recommendation**: Backup data regularly to prevent accidental loss.

## 🏗️ Technical Architecture

Lumina Mind uses a Monorepo architecture:

```
packages/
├── core/       # Business logic (SM-2 algorithm, AI generation)
├── server/     # Express.js backend API
├── web/        # Next.js frontend interface
└── electron/   # Desktop support (experimental)
```

For detailed architecture, data flow design, and roadmap, see [Architecture Documentation](./ARCHITECTURE.md).

## 🗺️ Roadmap

### Near-term
- [ ] Card editing functionality
- [ ] Card archiving (auto-archive when mastered)
- [ ] CSV import/export
- [ ] Tag filtering and search

### Mid-term
- [ ] Complete Electron desktop experience
- [ ] Secure API key storage
- [ ] PDF file import
- [ ] Offline mode

### Long-term
- [ ] Recursive learning (AI deep conversations)
- [ ] Learning statistics and analytics
- [ ] Mobile app support
- [ ] Cloud sync (optional)

## 🛠️ Development

```bash
# Start development mode (runs server + web)
npm run dev

# Build production version
npm run build

# Type checking
npm run typecheck
```

Development mode runs both:
- Express Server: http://localhost:3001
- Next.js App: http://localhost:3000

## 📝 Data Storage

All data is stored locally:
- **Database**: `~/.lumina-mind/flashcards.db` (SQLite)
- **API Settings**: Browser LocalStorage
- **Backup Files**: User-specified download location

**Privacy Note**: Your data is completely under your control and never uploaded to any server. When generating with AI, your text is only sent to the API provider you configure.

## 🤝 Contributing

Issues and PRs are welcome!

If you find a bug or have a feature suggestion, please first check if there's an existing discussion in [Issues](https://github.com/yourusername/lumina-mind/issues).

## 📄 License

MIT License - see [LICENSE](./LICENSE) file

---

<p align="center">Made with ❤️ for lifelong learners</p>
