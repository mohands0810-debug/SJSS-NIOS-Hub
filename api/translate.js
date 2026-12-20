export default async function handler(req, res) {
  const { q, tl = 'kn' } = req.query;
  if (!q) {
    return res.status(400).json({ error: 'Missing query text' });
  }

  try {
    const cleanText = String(q).substring(0, 500).trim();
    const targetLang = ['kn', 'hi', 'en'].includes(String(tl)) ? String(tl) : 'kn';
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${encodeURIComponent(targetLang)}&dt=t&q=${encodeURIComponent(cleanText)}`;

    const upstream = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });

    if (!upstream.ok) {
      return res.status(upstream.status).json({ error: 'Upstream translation error' });
    }

    const data = await upstream.json();
    const translated = Array.isArray(data?.[0])
      ? data[0].map((part) => part?.[0] || '').join('').trim()
      : cleanText;

    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=604800, s-maxage=604800');
    res.setHeader('Access-Control-Allow-Origin', '*');
    return res.status(200).json({ translated: translated || cleanText, tl: targetLang });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Translation failed' });
  }
}
