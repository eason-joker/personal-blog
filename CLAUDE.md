# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

个人博客项目，使用 Next.js 14 + Tailwind CSS 构建，采用暗色极简主题风格。

## 技术栈

- **框架**: Next.js 14 (App Router)
- **样式**: Tailwind CSS
- **语言**: TypeScript
- **部署**: 支持静态导出 (output: 'export')

## 常用命令

```bash
cd blog
npm install     # 安装依赖
npm run dev    # 开发模式
npm run build  # 生产构建
npm run start  # 生产服务器
```

## 项目结构

```
blog/
├── src/
│   ├── app/              # Next.js App Router 页面
│   │   ├── posts/        # 文章列表和详情页
│   │   ├── about/        # 关于页面
│   │   ├── layout.tsx    # 根布局
│   │   └── page.tsx      # 首页
│   ├── components/        # React 组件
│   │   ├── Navbar.tsx    # 导航栏
│   │   └── Footer.tsx    # 页脚
│   └── app/globals.css   # 全局样式
├── public/               # 静态资源
├── tailwind.config.ts    # Tailwind 配置
└── next.config.js        # Next.js 配置
```

## 主题色彩

- 背景: `#0a0a0a`
- 前景: `#e0e0e0`
- 强调色: `#00ff88` (霓虹绿)
- 次强调: `#00b4d8` (青色)
- 静音: `#3a3a3a`
- 静音前景: `#888888`

## 添加新文章

在 `src/app/posts/[slug]/page.tsx` 的 `posts` 对象中添加新条目：

```typescript
const posts: Record<string, Post> = {
  'your-slug': {
    title: '文章标题',
    date: '2026-05-20',
    tags: ['Tag1', 'Tag2'],
    content: '文章内容...'
  }
}
```

## 路由说明

- `/` - 首页
- `/posts` - 文章列表
- `/posts/[slug]` - 文章详情
- `/about` - 关于页面