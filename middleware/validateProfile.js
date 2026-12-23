function validateProfile(req, res, next) {
  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
    return res.status(400).json({ error: 'Request body must be a JSON object' });
  }

  const { name, email, title, bio } = req.body;

  if (typeof name !== 'string' || !name.trim()) {
    return res.status(400).json({ error: 'name is required' });
  }
  if (typeof email !== 'string' || !email.trim() || !email.includes('@')) {
    return res.status(400).json({ error: 'valid email is required' });
  }
  if (typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({ error: 'title is required' });
  }
  if (typeof bio !== 'string' || !bio.trim()) {
    return res.status(400).json({ error: 'bio is required' });
  }

  next();
}

module.exports = validateProfile;
