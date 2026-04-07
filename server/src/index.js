app.get('/api/health', async (_req, res) => {
  try {
    res.json({ ok: true, ts: new Date(), version: '2.1.0' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});