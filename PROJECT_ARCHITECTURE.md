# Optimus Portfolio - 项目架构文档

## 📋 文档概述

本文档为 Optimus Portfolio 项目的全局规范和架构说明，供后续 AI 会话或开发者快速了解项目结构。

**项目类型**：静态作品集展示网站  
**当前状态**：已完成核心展示功能，后续可扩展

---

## 1. 技术栈概览

### 核心框架

| 技术 | 版本 | 用途 |
|------|------|------|
| React | 19.0.0 | UI 框架 |
| TypeScript | ~5.8.2 | 类型系统 |
| Vite | 6.2.0 | 构建工具 |

### UI 与样式

| 技术 | 版本 | 用途 |
|------|------|------|
| Tailwind CSS | 4.1.14 | 样式框架 |
| @tailwindcss/vite | 4.1.14 | Vite 集成 |
| clsx | 2.1.1 | 条件类名合并 |
| tailwind-merge | 3.5.0 | Tailwind 类名合并 |

### 动画与交互

| 技术 | 版本 | 用途 |
|------|------|------|
| motion (Framer Motion) | ^12.23.24 | 页面动画 |
| lucide-react | ^0.546.0 | 图标库 |

### 辅助库

| 技术 | 版本 | 用途 |
|------|------|------|
| @google/genai | ^1.29.0 | Google Gemini AI SDK（已安装，未使用） |
| express | ^4.21.2 | Express 服务器（已安装，未使用） |
| dotenv | ^17.2.3 | 环境变量管理 |

### 开发工具

| 技术 | 版本 | 用途 |
|------|------|------|
| autoprefixer | ^10.4.21 | CSS 前缀 |
| tsx | ^4.21.0 | TypeScript 执行器 |
| @types/express | ^4.17.21 | Express 类型 |
| @types/node | ^22.14.0 | Node 类型 |

---

## 2. 目录结构

```
optimus-portfolio/
├── src/
│   ├── components/          # React 组件目录
│   │   ├── About.tsx        # 关于页面组件
│   │   ├── Home.tsx        # 首页组件
│   │   ├── Navigation.tsx  # 导航栏组件
│   │   └── Works.tsx       # 作品集页面组件
│   ├── lib/                # 工具函数目录
│   │   └── utils.ts       # 通用工具函数（cn 类名合并）
│   ├── App.tsx             # 主应用组件（状态管理、路由模拟）
│   ├── main.tsx            # 入口文件
│   └── index.css           # 全局样式（Tailwind 配置）
├── index.html              # HTML 入口
├── package.json            # 依赖配置
├── vite.config.ts          # Vite 配置
├── tsconfig.json           # TypeScript 配置
├── .env.example            # 环境变量示例
└── README.md               # 项目说明
```

### 目录职责说明

| 目录/文件 | 职责 |
|----------|------|
| `src/components/` | 所有业务组件，无通用 UI 组件区分 |
| `src/lib/` | 工具函数（目前仅 `cn` 工具函数） |
| `src/App.tsx` | 主组件，包含全局状态（activeTab）和页面渲染逻辑 |
| `src/main.tsx` | React 应用入口，渲染 App 组件 |
| `src/index.css` | 全局样式 + Tailwind v4 主题配置 |

---

## 3. 入口文件与核心路由体系

### 入口文件链路

```
index.html
    └── <script type="module" src="/src/main.tsx">
            └── React.createRoot(document.getElementById('root'))
                └── <App />
                    └── <Navigation /> + <Home|About|Works />
```

### 路由体系（状态模拟）

项目**不使用 react-router**，而是通过 React 状态模拟路由：

```typescript
// src/App.tsx
const [activeTab, setActiveTab] = useState('home'); // 'home' | 'about' | 'works'

// 渲染逻辑
{activeTab === 'home' && <Home />}
{activeTab === 'about' && <About />}
{activeTab === 'works' && <Works />}
```

---

## 4. 核心开发规范

### 4.1 如何添加新页面

1. **创建组件**：在 `src/components/` 下创建新组件文件（如 `Contact.tsx`）
2. **注册路由**：在 `src/App.tsx` 中：
   - 添加新的 tab 选项到 tabs 数组
   - 添加状态判断渲染新组件
3. **添加动画**：使用 `motion` 包裹组件，参考现有组件写法

示例代码：

```typescript
// src/App.tsx
const [activeTab, setActiveTab] = useState('home');

// tabs 数组添加新项
const tabs = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'works', label: 'Works' },
  { id: 'contact', label: 'Contact' }, // 新增
];

// 渲染
{activeTab === 'contact' && <Contact />}
```

### 4.2 如何发起 API 请求

**当前状态**：项目未封装 API 请求层，如需添加请按以下步骤：

1. **创建 API 模块**：在 `src/lib/` 下创建 `api.ts`

```typescript
// src/lib/api.ts
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

interface RequestOptions extends RequestInit {
  token?: string;
}

async function request<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
  const { token, ...fetchOptions } = options;

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...fetchOptions,
    headers,
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }

  return response.json();
}

export const api = {
  get: <T>(endpoint: string, token?: string) =>
    request<T>(endpoint, { method: 'GET', token }),
  post: <T>(endpoint: string, data: unknown, token?: string) =>
    request<T>(endpoint, { method: 'POST', body: JSON.stringify(data), token }),
};
```

2. **使用方式**：

```typescript
import { api } from '@/lib/api';

// 调用
const data = await api.get<{ name: string }>('/user');
```

### 4.3 状态管理规范

**当前规范**：使用 React 内置状态

- **全局状态**：在 `App.tsx` 中使用 `useState` 管理
- **组件状态**：各组件内部使用 `useState`

**如需引入全局状态管理**（推荐 Zustand）：

```bash
npm install zustand
```

```typescript
// src/lib/store.ts
import { create } from 'zustand';

interface AppState {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  activeTab: 'home',
  setActiveTab: (tab) => set({ activeTab: tab }),
}));
```

### 4.4 样式规范

**Tailwind CSS v4 配置方式**：

```css
/* src/index.css */
@import "tailwindcss";

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Space Grotesk", sans-serif;
  --color-background: #000000;
  --color-foreground: #ffffff;
  --color-muted: #71717a;
}

@layer base {
  body {
    background-color: var(--color-background);
    color: var(--color-foreground);
    font-family: var(--font-sans);
  }
}
```

**类名合并工具**（已在 `src/lib/utils.ts` 中提供）：

```typescript
import { cn } from '@/lib/utils';

<button className={cn("base-class", isActive && "active-class")} />
```

### 4.5 组件开发规范

**现有组件结构**：

- 组件文件采用 PascalCase 命名（如 `Home.tsx`、`Navigation.tsx`）
- 无通用 UI 组件库，所有组件均为业务组件
- 组件内数据建议抽取为常量或配置文件（如 Works.tsx 中的 projects 数组）

**推荐组件结构**：

```typescript
// src/components/NewComponent.tsx
import { motion } from 'motion/react';

interface NewComponentProps {
  // props 类型定义
}

export default function NewComponent({ ...props }: NewComponentProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* 内容 */}
    </motion.div>
  );
}
```

---

## 5. 开发命令

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动开发服务器（端口 3000） |
| `npm run build` | 生产构建 |
| `npm run preview` | 预览生产构建 |
| `npm run lint` | TypeScript 类型检查 |

---

## 6. 环境变量

创建 `.env` 文件（参考 `.env.example`）：

```env
VITE_API_BASE_URL=http://localhost:3000/api
GEMINI_API_KEY=your-api-key-here
```

---

## 7. 注意事项

1. **无 Router**：项目使用状态模拟路由，非 react-router
2. **静态数据**：当前作品集数据硬编码在组件中
3. **已安装未使用的依赖**：
   - `@google/genai` - Google Gemini AI SDK
   - `express` - 后端服务器
   如需使用请在代码中引入

---

## 8. 扩展建议

如需将项目扩展为更复杂的应用，建议：

- [ ] 引入 `react-router-dom` 实现真正的路由系统
- [ ] 引入 `zustand` 进行全局状态管理
- [ ] 抽离 `src/components/ui/` 通用 UI 组件库
- [ ] 封装 API 请求层（axios + 拦截器）
- [ ] 将硬编码数据迁移到配置文件或 CMS

---

*本文档最后更新于 2026-03-19*
