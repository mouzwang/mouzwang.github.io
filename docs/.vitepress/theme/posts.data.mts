import { createContentLoader } from 'vitepress'

export interface PostItem {
  title: string
  url: string
  date: {
    time: number
    iso: string
    string: string
    year: string
    monthDay: string
  }
  tags: string[]
  category: string
  description: string
  readingMinutes: number
}

declare const data: PostItem[]
export { data }

function formatDate(raw: string | Date): PostItem['date'] {
  const d = new Date(raw)
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return {
    time: +d,
    iso: `${year}-${month}-${day}`,
    string: `${year}/${month}/${day}`,
    year: `${year}年`,
    monthDay: `${month}/${day}`,
  }
}

export default createContentLoader('posts/*.md', {
  includeSrc: true,
  transform(raw): PostItem[] {
    return raw
      .filter(({ frontmatter }) => !frontmatter.draft)
      .map(({ url, frontmatter, src }) => {
        const plain = (src || '')
          .replace(/^---[\s\S]*?---/, '')
          .replace(/```[\s\S]*?```/g, ' ')
          .replace(/[#>*`\[\]()_-]/g, ' ')
          .trim()
        const cjkCount = (plain.match(/[\u4e00-\u9fa5]/g) || []).length
        const wordCount = (plain.match(/[A-Za-z0-9_]+/g) || []).length
        const readingMinutes = Math.max(1, Math.round((cjkCount + wordCount * 1.5) / 380))

        return {
          title: String(frontmatter.title || '无标题'),
          url,
          date: formatDate(frontmatter.date || '2026-12-14'),
          tags: Array.isArray(frontmatter.tags) ? frontmatter.tags.map(String) : [],
          category: String(frontmatter.category || '技术笔记'),
          description: String(frontmatter.description || ''),
          readingMinutes,
        }
      })
      .sort((a, b) => b.date.time - a.date.time)
  },
})
