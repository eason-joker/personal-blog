import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'

interface Post {
  title: string
  date: string
  content: string
  tags: string[]
}

const posts: Record<string, Post> = {
  'getting-started-with-nextjs': {
    title: 'Next.js 14 全栈开发入门指南',
    date: '2026-05-20',
    tags: ['Next.js', 'React', 'Frontend'],
    content: `
## 前言

Next.js 14 带来了革命性的变化，特别是 App Router 的引入让全栈开发变得更加直观和强大。

## Server Components

Server Components 是 Next.js 14 的核心特性，允许组件在服务器端渲染，减少客户端 JavaScript 体积。

## Data Fetching

新的数据获取方式更加简单：

\`\`\`typescript
async function getData() {
  const res = await fetch('https://api.example.com/data')
  return res.json()
}
\`\`\`

## 总结

Next.js 14 为现代 Web 开发提供了强大的工具集。
    `
  },
  'tailwind-css-best-practices': {
    title: 'Tailwind CSS 实用技巧与最佳实践',
    date: '2026-05-15',
    tags: ['Tailwind', 'CSS', 'Frontend'],
    content: `
## 为什么选择 Tailwind CSS

Tailwind CSS 通过原子化的方式提供样式类，大大提升了开发效率。

## 常用技巧

1. 使用 \`@apply\` 提取重复样式
2. 利用 \`group\` 和 \`group-hover\` 实现复杂交互
3. 使用 \`dark:\` 前缀支持暗色主题

## 性能优化

确保在生产环境启用 JIT 模式，可以显著减少生成的 CSS 体积。
    `
  },
  'typescript-advanced-patterns': {
    title: 'TypeScript 高级类型技巧',
    date: '2026-05-10',
    tags: ['TypeScript', 'Programming'],
    content: `
## 泛型约束

使用 \`extends\` 关键字约束泛型类型：

\`\`\`typescript
function identity<T extends { id: number }>(arg: T): T {
  return arg
}
\`\`\`

## 条件类型

条件类型可以根据条件选择类型：

\`\`\`typescript
type NonNullable<T> = T extends null | undefined ? never : T
\`\`\`

## 映射类型

映射类型可以批量转换属性：

\`\`\`typescript
type Readonly<T> = {
  readonly [P in keyof T]: T[P]
}
\`\`\`
    `
  },
  'building-dark-mode': {
    title: '打造优雅的暗色主题网站',
    date: '2026-05-05',
    tags: ['CSS', 'Design', 'UX'],
    content: `
## 色彩系统设计

暗色主题的关键在于正确的对比度和层次感。

### 主色调
- 背景色：#0a0a0a
- 前景色：#e0e0e0
- 强调色：#00ff88

## 用户偏好

使用 \`prefers-color-scheme\` 检测系统主题偏好：

\`\`\`css
@media (prefers-color-scheme: dark) {
  :root {
    --background: #0a0a0a;
  }
}
\`\`\`

## 过渡动画

添加平滑的主题切换动画可以显著提升用户体验。
    `
  },
}

function generateStaticParams() {
  return Object.keys(posts).map((slug) => ({ slug }))
}

export { generateStaticParams }

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = posts[params.slug]

  if (!post) {
    return (
      <>
        <Navbar />
        <main className="flex-1 pt-20 pb-12">
          <div className="max-w-4xl mx-auto px-4">
            <h1 className="text-4xl font-bold text-[#ff6b6b]">文章不存在</h1>
            <Link href="/posts" className="text-[#00ff88] hover:underline mt-8 block">
              ← 返回文章列表
            </Link>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-20 pb-12">
        <article className="max-w-4xl mx-auto px-4">
          <header className="py-12 border-b border-[#3a3a3a]">
            <Link href="/posts" className="text-[#888888] hover:text-[#00ff88] text-sm mb-4 block">
              ← 返回文章列表
            </Link>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[#00b4d8] font-mono">{post.date}</span>
              <div className="flex gap-2">
                {post.tags.map(tag => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 text-xs bg-[#3a3a3a] rounded text-[#888888]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold">{post.title}</h1>
          </header>

          <div className="py-12 prose prose-invert max-w-none">
            <div className="whitespace-pre-wrap text-[#e0e0e0] leading-relaxed">
              {post.content}
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  )
}