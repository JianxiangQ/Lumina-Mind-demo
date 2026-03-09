# Lumina Mind 架构文档

本文档详细介绍 Lumina Mind 的技术架构、项目结构和未来开发计划。

## 系统架构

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

## Monorepo 结构

```
lumina-mind/
├── packages/
│   ├── core/              # 业务逻辑层
│   │   ├── flashcard/     # 闪卡 CRUD、数据模型
│   │   ├── repetition/    # SM-2 间隔重复算法
│   │   └── ai/            # LLM 集成、提示词工程
│   ├── server/            # Express.js 后端
│   │   ├── routes/        # REST API 路由
│   │   └── index.ts       # 服务入口
│   ├── web/               # Next.js 前端
│   │   └── src/app/       # 页面组件
│   └── electron/          # Electron 桌面端
│       ├── main.ts        # 主进程
│       └── preload.ts     # 预加载脚本
├── public/                # 静态资源
└── package.json           # 根工作区配置
```

## 数据流

### 1. 闪卡创建流程
```
用户输入 → Web Frontend → Express API → Core Module → SQLite
```

### 2. AI 生成流程
```
用户文本 → Web Frontend → Express API → AI Module → LLM API
                                               ↓
用户确认 ← Web Frontend ← Express API ← Flashcard Module
```

### 3. 复习流程
```
用户评分 → Web Frontend → Express API → SM2 Algorithm → SQLite
                                               ↓
              下次复习时间 ← 计算结果 ← SM2 Algorithm
```

## 技术栈详解

### 前端
- **Next.js 14**: React 框架，支持 App Router
- **React 18**: UI 组件库
- **Tailwind CSS**: 实用优先的 CSS 框架
- **Zod**: 运行时类型验证

### 后端
- **Express.js**: Web 服务器框架
- **CORS**: 跨域资源共享
- **tsx**: TypeScript 运行时（开发）

### 核心层
- **sql.js**: SQLite 的 JavaScript 实现
- **Zod**: Schema 验证

### 桌面端
- **Electron**: 跨平台桌面应用框架
- **electron-builder**: 应用打包工具

### 开发工具
- **TypeScript**: 类型安全的 JavaScript
- **npm Workspaces**: Monorepo 管理
- **concurrently**: 并行运行多个进程

## API 设计

### RESTful 端点

| 方法 | 端点 | 描述 |
|------|------|------|
| GET | `/cards` | 列出所有闪卡 |
| GET | `/cards/:id` | 获取单个闪卡 |
| POST | `/cards` | 创建闪卡 |
| PUT | `/cards/:id` | 更新闪卡 |
| DELETE | `/cards/:id` | 删除闪卡 |
| POST | `/generate` | AI 生成闪卡 |
| GET | `/review` | 获取待复习卡片 |
| POST | `/review/:id` | 提交复习结果 |
| GET | `/backup/export` | 导出数据 |
| POST | `/backup/import` | 导入数据 |
| GET | `/health` | 健康检查 |

### 跨包引用规范

```typescript
// ✅ 正确：使用 workspace 别名
import { createFlashcard } from "@my-app/core/flashcard";
import { sm2 } from "@my-app/core/repetition";

// ❌ 错误：使用相对路径
import { createFlashcard } from "../../core/src/flashcard";
```

## SM-2 算法实现

我们实现了 SuperMemo-2 间隔重复算法的简化版本：

### 参数
- **Interval**: 下次复习间隔（天数）
- **Ease Factor**: 难易度系数（1.3 - 2.5）
- **Repetitions**: 连续正确次数

### 评分映射
| 用户评分 | 数值 | 影响 |
|---------|------|------|
| Again | 1 | 重置进度，间隔=1天 |
| Hard | 2 | 增加间隔，EF-0.15 |
| Good | 4 | 正常增加间隔 |
| Easy | 5 | 大幅增加间隔，EF+0.15 |

### 归档规则
当连续正确次数 ≥ 7 时，卡片被视为"已掌握"，可从日常复习队列中移除。

## 当前限制

### 已实现
- ✅ Web 应用完整功能
- ✅ SQLite 本地存储
- ✅ AI 集成（支持多提供商）
- ✅ SM-2 算法
- ✅ JSON 备份/恢复

### 待完善
- ⚠️ 闪卡编辑功能（前端界面缺失）
- ⚠️ 归档功能（后端已支持，前端未实现）
- ⚠️ API 密钥安全存储（当前使用 localStorage）
- ⚠️ 标签过滤和搜索
- ⚠️ CSV 格式支持

## 未来路线图

### Phase 2: 桌面体验
- [ ] 完整的 Electron 集成
- [ ] 本地文件系统访问
- [ ] 系统托盘图标
- [ ] 自动更新机制
- [ ] API 密钥安全存储（safeStorage）
- [ ] PDF 文件导入
- [ ] 离线模式优化

### Phase 3: AI 增强
- [ ] 递归学习（对话式深度解释）
- [ ] 智能标签推荐
- [ ] 学习进度分析
- [ ] 个性化难度调整
- [ ] 多语言支持

### Phase 4: 协作与扩展
- [ ] 云同步（可选）
- [ ] 闪卡组分享
- [ ] 学习统计可视化
- [ ] 插件系统
- [ ] 移动应用

## 开发指南

### 本地开发

```bash
# 1. 安装依赖
npm install

# 2. 启动开发服务器
npm run dev
# 这会同时启动：
# - Express server (localhost:3001)
# - Next.js dev server (localhost:3000)

# 3. 访问应用
open http://localhost:3000
```

### 构建生产版本

```bash
# 构建所有包
npm run build

# 输出位置
# - packages/core/dist/
# - packages/server/dist/
# - packages/web/out/
```

### Electron 开发（实验性）

```bash
# 先启动 web 和 server
npm run dev

# 在另一个终端启动 Electron
npm run electron
```

**注意**: Electron 支持目前处于实验阶段，功能有限。

## 数据库 Schema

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

## 安全考虑

1. **API 密钥**: 当前存储在浏览器 localStorage，未来应使用 Electron safeStorage
2. **数据隔离**: 所有数据存储在用户主目录 `~/.lumina-mind/`
3. **CORS**: 后端允许跨域，仅用于本地开发
4. **输入验证**: 所有 API 输入使用 Zod 验证

## 性能优化

- 数据库索引加速查询
- AI 生成使用流式响应（待实现）
- 前端使用 React 并发特性
- 图片懒加载（图片卡片功能）

## 贡献指南

欢迎提交 PR！请确保：
1. 代码通过 TypeScript 类型检查
2. 遵循现有代码风格
3. 更新相关文档
4. 在 PR 中描述改动原因

---

**最后更新**: 2024年
