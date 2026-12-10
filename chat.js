export default async function handler(req, res) {
  const prompt = req.body?.prompt;
  if (req.method !== 'POST' || typeof prompt !== 'string' || prompt.length > 20000) return res.status(400).end();
  const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-goog-api-key': "AQ.Ab8RN6LnavvVrRMHLBRb43dQ9InxGvJTW9m4mwWbLDmDhxOvfA" },
    body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
  });
  if (!r.ok) { console.error(r.status, await r.text()); return res.status(502).end(); }
  const data = await r.json();
  const text = (data.candidates?.[0]?.content?.parts || []).filter(p => !p.thought).map(p => p.text || '').join('');
  if (!text) return res.status(502).end();
  res.json({ text });
}
