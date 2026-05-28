import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-[#3a3a3a] py-8">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <p className="text-[#888888] text-sm">
          © 2026 Personal Blog. Built with Next.js.
        </p>
        <div className="mt-4 flex justify-center gap-6">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#888888] hover:text-[#00ff88] transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#888888] hover:text-[#00ff88] transition-colors"
          >
            Twitter
          </a>
          <Link href="/rss.xml" className="text-[#888888] hover:text-[#00ff88] transition-colors">
            RSS
          </Link>
        </div>
      </div>
    </footer>
  )
}