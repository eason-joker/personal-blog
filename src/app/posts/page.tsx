import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'

const posts = [
  {
    slug: 'getting-started-with-nextjs',
    title: 'Next.js 14 全栈开发入门指南',
    date: '2026-05-20',
    excerpt: '探索 Next.js 14 的新特性，包括 App Router、Server Components 以及全新的数据获取方式。',
    tags: ['Next.js', 'React', 'Frontend']
  },
  {
    slug: 'tailwind-css-best-practices',
    title: 'Tailwind CSS 实用技巧与最佳实践',
    date: '2026-05-15',
    excerpt: '深入解析 Tailwind CSS 的核心概念，如何高效地构建响应式界面，以及常见陷阱的规避方法。',
    tags: ['Tailwind', 'CSS', 'Frontend']
  },
  {
    slug: 'typescript-advanced-patterns',
    title: 'TypeScript 高级类型技巧',
    date: '2026-05-10',
    excerpt: '掌握 TypeScript 的高级类型系统，包括泛型、条件类型、映射类型等复杂概念。',
    tags: ['TypeScript', 'Programming']
  },
  {
    slug: 'building-dark-mode',
    title: '打造优雅的暗色主题网站',
    date: '2026-05-05',
    excerpt: '详细讲解如何实现一个完善的暗色主题，包括色彩系统设计、主题切换动画、以及用户偏好保存。',
    tags: ['CSS', 'Design', 'UX']
  },
]

export default function PostsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-20 pb-12">
        <div className="max-w-4xl mx-auto px-4">
          <header className="py-12 border-b border-[#3a3a3a]">
            <h1 className="text-4xl font-bold mb-4">
              <span className="text-[#00ff88] glow">/</span> 所有文章
            </h1>
            <p className="text-[#888888]">
              共 {posts.length} 篇文章，持续更新中...
            </p>
          </header>

          <div className="py-12 space-y-8">
            {posts.map((post) => (
              <article
                key={post.slug}
                className="group p-6 border border-[#3a3a3a] rounded-lg hover:border-[#00ff88]/50 transition-colors"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-[#00b4d8] text-sm font-mono">{post.date}</span>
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
                <h2 className="text-xl font-semibold mb-2 group-hover:text-[#00ff88] transition-colors">
                  <Link href={`/posts/${post.slug}`}>
                    {post.title}
                  </Link>
                </h2>
                <p className="text-[#888888] text-sm">{post.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}