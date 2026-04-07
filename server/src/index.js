async function start() {
  try {
    await db.connect();  console.log('✓ DB connected');
    await db.migrate();  console.log('✓ Tables ready');
    app.listen(PORT, () => console.log(`✓ Grassion running on port ${PORT}`));
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}