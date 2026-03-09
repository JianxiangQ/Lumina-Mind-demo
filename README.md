# Lumina Mind

AI-powered flashcard learning system with spaced repetition.

## Features

- **Smart Flashcard Management**: Create, edit, and organize flashcards with tags and difficulty levels
- **AI-Powered Generation**: Automatically generate flashcards from text using LLMs (OpenAI, Anthropic, Zhipu)
- **Spaced Repetition**: SM-2 algorithm for optimal review scheduling
- **BYOK (Bring Your Own Key)**: Use your own API keys for AI features
- **Local-First**: All data stored locally on your machine
- **Backup & Restore**: Export/import data in JSON format

## Tech Stack

- **Frontend**: Next.js 14, React, Tailwind CSS
- **Backend**: Express.js, SQLite
- **Desktop**: Electron
- **Runtime**: Node.js
- **Monorepo**: npm Workspaces

## Project Structure

```
lumina-mind/
├── packages/
│   ├── core/             # Business logic
│   │   ├── flashcard/    # Card CRUD operations (SQLite)
│   │   ├── repetition/   # SM-2 algorithm
│   │   └── ai/           # LLM integration
│   ├── server/           # Express.js server
│   │   ├── routes/        # API routes
│   │   └── index.ts       # Server entry
│   ├── web/              # Next.js frontend
│   │   └── src/app/      # App pages
│   └── electron/         # Electron main process
│       ├── main.ts        # Main process
│       └── preload.ts     # Preload script
├── public/               # App icon
└── package.json          # Root workspace
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) >= 18.0
- [npm](https://www.npmjs.com/)

### Installation

```bash
# Install dependencies
npm install

# Start development (runs server + web)
npm run dev

# Start Electron app
npm run electron
```

### Development

The development mode runs three processes:
- **Server**: Express.js on http://localhost:3001
- **Web**: Next.js on http://localhost:3000
- **Electron**: Desktop app window

### Building

```bash
# Build all packages
npm run build

# Package Electron app
npm run package
```

The packaged app will be in `packages/electron/dist/`.

### Environment Variables

No environment variables required for basic functionality.

For AI features, configure your API keys in the app Settings:
- OpenAI: Get key from https://platform.openai.com/api-keys
- Anthropic: Get key from https://console.anthropic.com/
- Zhipu: Get key from https://open.bigmodel.cn/

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/cards` | List all flashcards |
| GET | `/cards/{id}` | Get a flashcard |
| POST | `/cards` | Create a flashcard |
| PUT | `/cards/{id}` | Update a flashcard |
| DELETE | `/cards/{id}` | Delete a flashcard |
| POST | `/generate` | Generate flashcards with AI |
| GET | `/review` | Get due cards for review |
| POST | `/review/{id}` | Submit review result |
| GET | `/backup/export` | Export all cards to JSON |
| POST | `/backup/import` | Import cards from JSON |

## Spaced Repetition Algorithm

Lumina Mind uses the SM-2 algorithm with the following quality ratings:

- **Again**: Forgot completely (reset progress)
- **Hard**: Remembered with difficulty
- **Good**: Remembered correctly
- **Easy**: Remembered instantly

Cards are automatically archived after 7 consecutive correct reviews.

## Data Storage

All data is stored locally in:
- **Database**: `~/.lumina-mind/flashcards.db` (SQLite)
- **API Keys**: Stored in OS keychain (macOS Keychain, Windows Credential Manager, Linux libsecret)

## License

MIT
