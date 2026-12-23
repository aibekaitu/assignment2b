const Profile = require('../models/profileModel');

function parseId(rawId) {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }
  return id;
}

function getAllProfiles(req, res) {
  const profiles = Profile.getAll();
  res.status(200).json(profiles);
}

function getProfileById(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: 'Invalid profile id' });
  }

  const profile = Profile.getById(id);
  if (!profile) {
    return res.status(404).json({ error: 'Profile not found' });
  }

  res.status(200).json(profile);
}

function createProfile(req, res) {
  const profile = Profile.create(req.body);
  res.status(201).json(profile);
}

function updateProfile(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: 'Invalid profile id' });
  }

  const updated = Profile.update(id, req.body);
  if (!updated) {
    return res.status(404).json({ error: 'Profile not found' });
  }

  res.status(200).json(updated);
}

function deleteProfile(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: 'Invalid profile id' });
  }

  const deleted = Profile.remove(id);
  if (!deleted) {
    return res.status(404).json({ error: 'Profile not found' });
  }

  res.status(200).json({ message: 'Profile deleted', id: id });
}

module.exports = {
  getAllProfiles,
  getProfileById,
  createProfile,
  updateProfile,
  deleteProfile
};
