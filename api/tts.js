export default async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return res.status(405).send('Method not allowed');
  }

  const { q, tl = 'kn' } = req.query || {};
  if (!q || typeof q !== 'string') {
    return res.status(400).send('Missing query text');
  }

  const allowedLangs = ['kn', 'hi', 'en'];
  if (!allowedLangs.includes(String(tl))) {
    return res.status(400).send('Unsupported language');
  }
  const lang = String(tl);
  const cleanText = String(q).slice(0, 200).trim();
  if (!cleanText) {
    return res.status(400).send('Empty query text');
  }

  try {
    const url = `https://translate.google.com/translate_tts?ie=UTF-8&tl=${encodeURIComponent(lang)}&client=tw-ob&q=${encodeURIComponent(cleanText)}`;

    const upstream = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      }
    });

    if (!upstream.ok) {
      return res.status(upstream.status).send('Upstream TTS error');
    }

    const arrayBuf = await upstream.arrayBuffer();
    const buffer = Buffer.from(arrayBuf);

    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'no-referrer');
    res.setHeader('Cache-Control', 'public, max-age=604800, s-maxage=604800');
    return res.status(200).send(buffer);
  } catch (err) {
    return res.status(500).send('Error processing TTS');
  }
}
