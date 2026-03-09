# Lumina Mind Architecture Documentation

This document details the technical architecture, project structure, and future development plans of Lumina Mind.

## System Architecture

```mermaid
flowchart TB
    subgraph Frontend["Frontend (Next.js)"]
        UI["React UI Components"]
        Pages["App Pages"]
        API["API Client"]
    end

    subgraph Backend["Backend (Express.js)"]
        Routes["API Routes"]
        Middleware["Middleware"]
    end

    subgraph Core["Core (Business Logic)"]
        Flashcard["Flashcard Module"]
        SM2["SM-2 Algorithm"]
        AI["AI Generator"]
    end

    subgraph Storage["Storage"]
        SQLite[(SQLite Database)]
        LocalStorage[(Browser LocalStorage)]
    end

    subgraph External["External Services"]
        LLM["LLM APIs\n(OpenAI/Anthropic/etc.)"]
    end

    UI --> Pages
    Pages --> API
    API --> Routes
    Routes --> Flashcard
    Routes --> SM2
    Routes --> AI
    Flashcard --> SQLite
    AI --> LLM

    style Frontend fill:#e1f5fe
    style Backend fill:#fff3e0
    style Core fill:#f3e5f5
    style Storage fill:#e8f5e9
    style External fill:#ffebee
```

## Monorepo Structure

```
lumina-mind/
├── packages/
│   ├── core/              # Business logic layer
│   │   ├── flashcard/     # Card CRUD, data models
│   │   ├── repetition/    # SM-2 spaced repetition algorithm
│   │   └── ai/            # LLM integration, prompt engineering
│   ├── server/            # Express.js backend
│   │   ├── routes/        # REST API routes
│   │   └── index.ts       # Server entry point
│   ├── web/               # Next.js frontend
│   │   └── src/app/       # Page components
│   └── electron/          # Desktop application
│       ├── main.ts        # Main process
│       └── preload.ts     # Preload script
├── public/                # Static assets
└── package.json           # Root workspace configuration
```

## Data Flow

### 1. Card Creation Flow
```
User Input → Web Frontend → Express API → Core Module → SQLite
```

### 2. AI Generation Flow
```
User Text → Web Frontend → Express API → AI Module → LLM API
                                               ↓
User Confirmation ← Web Frontend ← Express API ← Flashcard Module
```

### 3. Review Flow
```
User Rating → Web Frontend → Express API → SM2 Algorithm → SQLite
                                               ↓
              Next Review Date ← Calculated Result ← SM2 Algorithm
```

## Technology Stack

### Frontend
- **Next.js 14**: React framework with App Router
- **React 18**: UI component library
- **Tailwind CSS**: Utility-first CSS framework
- **Zod**: Runtime type validation

### Backend
- **Express.js**: Web server framework
- **CORS**: Cross-origin resource sharing
- **tsx**: TypeScript runtime (development)

### Core Layer
- **sql.js**: JavaScript implementation of SQLite
- **Zod**: Schema validation

### Desktop
- **Electron**: Cross-platform desktop framework
- **electron-builder**: Application packaging tool

### Development Tools
- **TypeScript**: Type-safe JavaScript
- **npm Workspaces**: Monorepo management
- **concurrently**: Parallel process execution

## API Design

### RESTful Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/cards` | List all flashcards |
| GET | `/cards/:id` | Get a single flashcard |
| POST | `/cards` | Create a flashcard |
| PUT | `/cards/:id` | Update a flashcard |
| DELETE | `/cards/:id` | Delete a flashcard |
| POST | `/generate` | AI generate flashcards |
| GET | `/review` | Get due cards for review |
| POST | `/review/:id` | Submit review result |
| GET | `/backup/export` | Export data |
| POST | `/backup/import` | Import data |
| GET | `/health` | Health check |

### Cross-Package Import Rules

```typescript
// ✅ Correct: Use workspace alias
import { createFlashcard } from "@my-app/core/flashcard";
import { sm2 } from "@my-app/core/repetition";

// ❌ Wrong: Use relative paths
import { createFlashcard } from "../../core/src/flashcard";
```

## SM-2 Algorithm Implementation

We implemented a simplified version of the SuperMemo-2 spaced repetition algorithm:

### Parameters
- **Interval**: Next review interval (days)
- **Ease Factor**: Difficulty coefficient (1.3 - 2.5)
- **Repetitions**: Consecutive correct attempts

### Rating Mapping
| User Rating | Value | Effect |
|-------------|-------|--------|
| Again | 1 | Reset progress, interval = 1 day |
| Hard | 2 | Increase interval, EF - 0.15 |
| Good | 4 | Normal interval increase |
| Easy | 5 | Significantly increase interval, EF + 0.15 |

### Archiving Rule
When consecutive correct attempts ≥ 7, cards are considered "mastered" and can be removed from the daily review queue.

## Current Limitations

### Implemented
- ✅ Web application with full functionality
- ✅ SQLite local storage
- ✅ AI integration (multiple providers)
- ✅ SM-2 algorithm
- ✅ JSON backup/restore

### To Be Improved
- ⚠️ Card editing functionality (UI missing)
- ⚠️ Archiving functionality (backend supported, frontend not implemented)
- ⚠️ API key secure storage (currently uses localStorage)
- ⚠️ Tag filtering and search
- ⚠️ CSV format support

## Future Roadmap

### Phase 2: Desktop Experience
- [ ] Complete Electron integration
- [ ] Local file system access
- [ ] System tray icon
- [ ] Auto-update mechanism
- [ ] API key secure storage (safeStorage)
- [ ] PDF file import
- [ ] Offline mode optimization

### Phase 3: AI Enhancements
- [ ] Recursive learning (conversational deep explanations)
- [ ] Smart tag recommendations
- [ ] Learning progress analytics
- [ ] Personalized difficulty adjustment
- [ ] Multi-language support

### Phase 4: Collaboration & Extensions
- [ ] Cloud sync (optional)
- [ ] Flashcard deck sharing
- [ ] Learning statistics visualization
- [ ] Plugin system
- [ ] Mobile app

## Development Guide

### Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev
# This runs both:
# - Express server (localhost:3001)
# - Next.js dev server (localhost:3000)

# 3. Access the app
open http://localhost:3000
```

### Build Production Version

```bash
# Build all packages
npm run build

# Output locations
# - packages/core/dist/
# - packages/server/dist/
# - packages/web/out/
```

### Electron Development (Experimental)

```bash
# First start web and server
npm run dev

# In another terminal, start Electron
npm run electron
```

**Note**: Electron support is currently experimental with limited functionality.

## Database Schema

```sql
CREATE TABLE flashcards (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  source TEXT NOT NULL,
  tags TEXT,
  difficulty TEXT NOT NULL,
  interval INTEGER NOT NULL,
  ease_factor REAL NOT NULL,
  repetitions INTEGER NOT NULL,
  next_review TEXT NOT NULL,
  last_review TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX idx_user_review ON flashcards(user_id, next_review);
CREATE INDEX idx_user_id ON flashcards(user_id);
```

## Security Considerations

1. **API Keys**: Currently stored in browser localStorage, should use Electron safeStorage in the future
2. **Data Isolation**: All data stored in user's home directory `~/.lumina-mind/`
3. **CORS**: Backend allows cross-origin, only for local development
4. **Input Validation**: All API inputs validated using Zod

## Performance Optimization

- Database indexes for faster queries
- AI generation using streaming responses (to be implemented)
- Frontend using React concurrency features
- Image lazy loading (for image card feature)

## Contributing Guidelines

Pull requests are welcome! Please ensure:
1. Code passes TypeScript type checking
2. Follows existing code style
3. Updates relevant documentation
4. Describes the reason for changes in the PR

---

**Last Updated**: 2026/03/09
