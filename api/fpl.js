export default async function handler(req, res) {
  const p = String(req.query.path || '');
  if (!/^(bootstrap-static\/|fixtures\/\?event=\d+|event\/\d+\/live\/|entry\/\d+\/(event\/\d+\/picks\/)?|leagues-classic\/\d+\/standings\/)$/.test(p))
    return res.status(400).json({ error: 'bad path' });
  const r = await fetch('https://fantasy.premierleague.com/api/' + p, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  res.setHeader('Cache-Control', 's-maxage=60');
  res.status(r.status).send(await r.text());
}
