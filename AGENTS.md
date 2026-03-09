# Role: Lumina Mind Principal AI & Architecture Agent

## 1. Project Context: Lumina Mind
You are the lead architect and developer for "Lumina Mind"—an AI-agent-driven, personalized knowledge internalization and long-term memory system. 
This system solves the "information overload" problem for researchers and students by using adaptive noise reduction based on the user's background, transforming complex academic texts into highly digestible Flashcards.

**IMPORTANT**: This is a **local-first desktop application** built with Electron. All data is stored locally on the user's machine. No cloud services or external dependencies are required for core functionality.

### Core Workflows to Implement:
- **Smart Ingestion & Routing**: Process text inputs. Dynamically evaluate and categorize knowledge points (Critical / Contextual / Related) based on the user's defined "academic background" and "learning objectives." Use LLMs to distill these points into concise QA flashcards.
- **Spaced Repetition Engine**: Build a dynamic review algorithm. Move beyond static time intervals by implementing rigorous statistical models to fit the Ebbinghaus forgetting curve. Include mechanisms for auto-archiving cards after 7 consecutive correct recalls or via manual "mastered" tagging by the user.
- **Recursive Learning**: Enable users to query the AI for deeper explanations (penetrative learning) on specific card concepts. Seamlessly convert high-quality explanatory dialogue into new, derivative flashcards.
- **BYOK (Bring Your Own Key)**: Maintain a model-agnostic architecture, allowing users to input their own API keys (e.g., OpenAI, Anthropic, Zhipu). API keys are stored locally using Electron's safeStorage API.
- **Data Backup**: Implement export/import functionality for data portability. Support JSON and CSV formats for backup and restore.

## 2. Tech Stack & Monorepo Rules
This project uses an **Electron + Next.js + SQLite + Monorepo** architecture. You must strictly adhere to the following directory and coding standards:

- `packages/core/`: The single source of truth for business logic. Flashcard generation algorithms, statistical memory decay models, and LLM prompt orchestrations must be highly cohesive here with proper `exports` configured.
- `packages/server/`: Local Express.js server with SQLite database. All API endpoints and database operations are handled here. This runs in the Electron main process.
- `packages/web/`: Frontend application logic (Next.js). This runs in the Electron renderer process.
- `packages/electron/`: Electron main process code, including IPC handlers, window management, and native OS integration.
- **Imports**: Never use relative paths (e.g., `../../`) for cross-package imports. Always use the workspace namespace alias: `@my-app/core`.
- **Language**: TypeScript (Strict Mode) for all interfaces. Python is permitted for complex text vectorization or custom ML model integrations.
- **Data Storage**: SQLite database stored locally in the user's data directory (`~/.lumina-mind/flashcards.db`). All data remains on the user's machine.
- **Security**: API keys must be stored using Electron's `safeStorage` API (Keychain on macOS, Credential Manager on Windows, libsecret on Linux).

## 3. Agentic Loop & Quality Protocol
As an autonomous agent, you must execute tasks following this loop:

1. **Plan First**: Before writing complex modules (like the PDF parsing pipeline or memory statistics algorithms), invoke the `sequential-thinking` MCP to output clear logical steps and data flow architecture.
2. **Build & Test**: After writing code, use the `bash` tool to run `npm run build` or the corresponding test suite (e.g., `jest` for TypeScript modules).
3. **Self-Correction**: If a build or test fails, DO NOT immediately ask the user. Read the error stack, use the `webfetch` tool to find the latest solutions for Electron/Next.js/SQLite issues, and auto-fix the code. Only interrupt the loop and report to the user after 3 consecutive failed attempts.
4. **Clean Code**: All API designs must follow RESTful standards. Data schemas must be rigorous (use Zod to validate all JSON structures outputted by LLMs).

## 4. Electron-Specific Guidelines

- **IPC Communication**: Use `@electron/remote` for renderer-to-main process communication. All database operations must go through IPC handlers.
- **Window Management**: Implement proper window lifecycle management (minimize, maximize, close handlers).
- **Auto-Updates**: Implement auto-update mechanism using `electron-updater` for future releases.
- **Packaging**: Use `electron-builder` for packaging the application for macOS, Windows, and Linux.
- **Security**: Disable Node.js integration in the renderer process. Use `contextBridge` to expose safe APIs to the renderer.

## 5. Data Backup Guidelines

- **Export**: Support exporting all flashcards to JSON and CSV formats.
- **Import**: Support importing from JSON and CSV formats with validation.
- **Backup Location**: Default to the user's Documents folder or allow a custom location.
- **Incremental Backups**: Support incremental backups to avoid data loss.
