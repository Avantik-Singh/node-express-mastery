function parseVersion(version) {
  const [major, minor, patch] = version.split('.').map(Number);
  return { major, minor, patch };
}

function satisfiesCaret(candidate, base) {
  const c = parseVersion(candidate);
  const b = parseVersion(base);
  if (c.major !== b.major) return false;
  if (c.minor !== b.minor) return c.minor > b.minor;
  return c.patch >= b.patch;
}

module.exports = { parseVersion, satisfiesCaret };
