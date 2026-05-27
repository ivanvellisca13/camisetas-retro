export default async function handler(req, res) {
  const { url } = req.query
  if (!url) return res.status(400).end()

  try {
    const imageRes = await fetch(decodeURIComponent(url), {
      headers: {
        'Referer': 'https://x.yupoo.com/',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      },
    })

    if (!imageRes.ok) return res.status(404).end()

    const buffer = await imageRes.arrayBuffer()
    const contentType = imageRes.headers.get('content-type') || 'image/jpeg'

    res.setHeader('Content-Type', contentType)
    // s-maxage: CDN de Vercel cachea 7 días en el edge → peticiones siguientes sin tocar Yupoo
    res.setHeader('Cache-Control', 'public, s-maxage=604800, stale-while-revalidate=86400, stale-if-error=86400')
    res.send(Buffer.from(buffer))
  } catch {
    res.status(500).end()
  }
}
