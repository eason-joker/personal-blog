import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-20 pb-12">
        <div className="max-w-4xl mx-auto px-4">
          <header className="py-12 border-b border-[#3a3a3a]">
            <h1 className="text-4xl font-bold mb-4">
              <span className="text-[#00ff88] glow">@</span> 关于我
            </h1>
          </header>

          <article className="py-12 prose prose-invert max-w-none">
            <p className="text-xl text-[#888888] mb-8">
              一名热爱技术的前端开发者，专注于现代 Web 技术栈。
            </p>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-[#00ff88]">技术栈</h2>
            <ul className="list-disc list-inside space-y-2 text-[#e0e0e0]">
              <li>Next.js / React</li>
              <li>TypeScript</li>
              <li>Tailwind CSS</li>
              <li>Node.js</li>
              <li>PostgreSQL / MongoDB</li>
            </ul>

            <h2 className="text-2xl font-bold mt-12 mb-4 text-[#00ff88]">联系方式</h2>
            <div className="flex gap-6">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#00ff88] transition-colors"
              >
                GitHub
              </a>
              <a
                href="mailto:example@email.com"
                className="hover:text-[#00ff88] transition-colors"
              >
                Email
              </a>
            </div>
          </article>

          <div className="mt-12">
            <Link
              href="/posts"
              className="text-[#00ff88] hover:underline"
            >
              ← 返回文章列表
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}