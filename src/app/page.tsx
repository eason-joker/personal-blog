import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-20 pb-12">
        <div className="max-w-4xl mx-auto px-4">
          {/* Hero Section */}
          <section className="min-h-[70vh] flex flex-col justify-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="text-[#00ff88] glow">Hello,</span>
              <br />
              I'm a Developer
            </h1>
            <p className="text-xl text-[#888888] max-w-2xl mb-8">
              专注于技术分享与生活记录。分享前端开发、架构设计以及个人成长心得。
            </p>
            <div className="flex gap-4">
              <Link
                href="/posts"
                className="px-6 py-3 bg-[#00ff88] text-[#0a0a0a] font-semibold rounded hover:opacity-90 transition-opacity"
              >
                阅读文章
              </Link>
              <Link
                href="/about"
                className="px-6 py-3 border border-[#3a3a3a] rounded hover:border-[#00ff88] transition-colors"
              >
                关于我
              </Link>
            </div>
          </section>

          {/* Recent Posts */}
          <section className="mt-24">
            <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
              <span className="text-[#00ff88]">//</span> 最新文章
            </h2>
            <div className="grid gap-6">
              {[1, 2, 3].map((i) => (
                <article
                  key={i}
                  className="p-6 border border-[#3a3a3a] rounded-lg hover:border-[#00ff88]/50 transition-colors"
                >
                  <span className="text-[#00b4d8] text-sm font-mono">2026-05-{20 - i}</span>
                  <h3 className="text-xl font-semibold mt-2 mb-2">
                    <Link href={`/posts/demo-post-${i}`}>
                      示例文章标题 {i}
                    </Link>
                  </h3>
                  <p className="text-[#888888] text-sm line-clamp-2">
                    这是文章的简要描述，展示了文章内容的预览...
                  </p>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}