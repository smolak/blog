import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import { allBlogs } from 'contentlayer/generated'
import siteMetadata from '@/data/siteMetadata'

// One 1200×630 preview card per post, used for LinkedIn and X when a post has no `images`.
export const dynamic = 'force-static'

export const generateStaticParams = async () =>
  allBlogs.map((p) => ({ slug: p.slug.split('/').map((name) => decodeURI(name)) }))

const font = (weight: 400 | 700) =>
  readFile(join(process.cwd(), `assets/fonts/space-grotesk-latin-${weight}.woff`))

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })

export async function GET(_req: Request, props: { params: Promise<{ slug: string[] }> }) {
  const params = await props.params
  const slug = decodeURI(params.slug.join('/'))
  const post = allBlogs.find((p) => p.slug === slug)
  if (!post) {
    return new Response('Not found', { status: 404 })
  }

  const title = post.title
  const titleSize = title.length > 70 ? 56 : title.length > 40 ? 66 : 78

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '80px 96px',
        background: '#030712',
        borderBottom: '8px solid #2563eb',
        fontFamily: 'Space Grotesk',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
        <svg width="72" height="72" viewBox="0 0 40 40">
          <rect x="1" y="1" width="38" height="38" rx="9" fill="#2563eb" />
          <path
            d="M16.5 10.5V23.5a4.75 4.75 0 0 1-9.5 0"
            fill="none"
            stroke="#fff"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          <path
            d="M32 13.5c-.6-2-2.2-3-4.2-3-2.5 0-4.3 1.5-4.3 3.8 0 5.2 8.8 3.4 8.8 9.3 0 2.5-2 4.2-4.6 4.2-2.2 0-3.9-1.1-4.6-3.2"
            fill="none"
            stroke="#fff"
            strokeWidth="3.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <div style={{ fontSize: 34, fontWeight: 700, color: '#f3f4f6' }}>
          {siteMetadata.headerTitle}
        </div>
      </div>
      <div
        style={{
          display: 'flex',
          fontSize: titleSize,
          fontWeight: 700,
          lineHeight: 1.1,
          letterSpacing: -1,
          color: '#f3f4f6',
        }}
      >
        {title}
      </div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 30,
          color: '#9ca3af',
        }}
      >
        <div>{formatDate(post.date)}</div>
        <div style={{ color: '#60a5fa' }}>{siteMetadata.siteUrl.replace('https://', '')}</div>
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Space Grotesk', data: await font(400), weight: 400, style: 'normal' },
        { name: 'Space Grotesk', data: await font(700), weight: 700, style: 'normal' },
      ],
    }
  )
}
