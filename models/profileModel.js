const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../data/profiles.json');

function readProfiles() {
  const data = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(data);
}

function writeProfiles(profiles) {
  fs.writeFileSync(filePath, JSON.stringify(profiles, null, 2), 'utf-8');
}

function getAll() {
  return readProfiles();
}

function getById(id) {
  const profiles = readProfiles();
  return profiles.find(p => p.id === id) || null;
}

function create(profileData) {
  const profiles = readProfiles();
  let maxId = 0;

  for (const p of profiles) {
    if (p.id > maxId) {
      maxId = p.id;
    }
  }

  const newProfile = {
    id: maxId + 1,
    name: profileData.name.trim(),
    email: profileData.email.trim(),
    title: profileData.title.trim(),
    bio: profileData.bio.trim()
  };

  profiles.push(newProfile);
  writeProfiles(profiles);
  return newProfile;
}

function update(id, profileData) {
  const profiles = readProfiles();
  const index = profiles.findIndex(p => p.id === id);

  if (index === -1) {
    return null;
  }

  profiles[index] = {
    id: id,
    name: profileData.name.trim(),
    email: profileData.email.trim(),
    title: profileData.title.trim(),
    bio: profileData.bio.trim()
  };

  writeProfiles(profiles);
  return profiles[index];
}

function remove(id) {
  const profiles = readProfiles();
  const index = profiles.findIndex(p => p.id === id);

  if (index === -1) {
    return false;
  }

  profiles.splice(index, 1);
  writeProfiles(profiles);
  return true;
}

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove
};
