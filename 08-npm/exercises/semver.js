// EXERCISE: work with semver strings.
// Check your work with: npm test -- 08-npm

// TODO 1: parse a semver string like "4.21.3" into
// { major: 4, minor: 21, patch: 3 } (numbers, not strings).
// Hint: .split('.') and Number()
function parseVersion(version) {
  // your code here
}

// TODO 2: return true if `candidate` satisfies a caret range on `base`
// (i.e. "^base"): same major version AND candidate >= base.
// e.g. satisfiesCaret('4.22.0', '4.21.0') -> true
//      satisfiesCaret('5.0.0', '4.21.0')  -> false (major changed)
//      satisfiesCaret('4.20.0', '4.21.0') -> false (older)
function satisfiesCaret(candidate, base) {
  // your code here
}

module.exports = { parseVersion, satisfiesCaret };
