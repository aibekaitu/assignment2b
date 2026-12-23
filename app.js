const express = require('express');
const logger = require('./middleware/logger');
const profileRoutes = require('./routes/profileRoutes');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(logger);

app.use('/api/profiles', profileRoutes);

app.use((req, res) => {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.originalUrl}` });
});

app.use((err, req, res, next) => {
  console.error(err);

  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON syntax' });
  }

  const status = err.status || 500;
  res.status(status).json({
    error: status < 500 ? err.message : 'Internal server error'
  });
});

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
