export default async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { q, tl = 'kn' } = req.query || {};
  if (!q || typeof q !== 'string') {
    return res.status(400).json({ error: 'Missing query text' });
  }

  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'no-referrer');

  const cleanText = String(q).substring(0, 480).trim();
  const targetLang = ['kn', 'hi', 'ta', 'te', 'ml', 'en'].includes(String(tl)) ? String(tl) : 'kn';

  if (targetLang === 'en') {
    return res.status(200).json({ translated: cleanText, tl: 'en', provider: 'passthrough' });
  }

  // 1. Primary: MyMemory API (reliable from serverless IPs, CORS-friendly)
  try {
    const mmUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(cleanText)}&langpair=en|${targetLang}`;
    const mmRes = await fetch(mmUrl, {
      headers: { 'User-Agent': 'VidyaMarga-Education-Platform/1.0' }
    });
    if (mmRes.ok) {
      const mmData = await mmRes.json();
      const rawTranslated = mmData?.responseData?.translatedText?.trim();
      const translated = rawTranslated ? rawTranslated.replace(/<\/?g[^>]*>/gi, '').replace(/\s+/g, ' ').trim() : '';
      if (translated && translated.toLowerCase() !== cleanText.toLowerCase()) {
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.setHeader('Cache-Control', 'public, max-age=604800, s-maxage=604800');
        res.setHeader('Access-Control-Allow-Origin', '*');
        return res.status(200).json({ translated, tl: targetLang, provider: 'mymemory' });
      }
    }
  } catch (_) {}

  // 2. Fallback: Google Translate gtx
  try {
    const gUrl = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${encodeURIComponent(targetLang)}&dt=t&q=${encodeURIComponent(cleanText)}`;
    const gRes = await fetch(gUrl, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }
    });
    if (gRes.ok) {
      const gData = await gRes.json();
      const translated = Array.isArray(gData?.[0])
        ? gData[0].map((part) => part?.[0] || '').join('').trim()
        : '';
      if (translated) {
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.setHeader('Cache-Control', 'public, max-age=604800, s-maxage=604800');
        res.setHeader('Access-Control-Allow-Origin', '*');
        return res.status(200).json({ translated, tl: targetLang, provider: 'google' });
      }
    }
  } catch (_) {}

  return res.status(502).json({ error: 'All translation providers failed' });
}
