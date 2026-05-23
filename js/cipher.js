/**
 * Caesar Cipher — Core Algorithm
 * SkillCraft Technology
 */

/**
 * Applies Caesar cipher to a character.
 * Only shifts A–Z and a–z; leaves everything else unchanged.
 * @param {string} char  - Single character
 * @param {number} shift - Shift value (1–25)
 * @param {boolean} encrypt - true = encrypt, false = decrypt
 * @returns {string} Transformed character
 */
function shiftChar(char, shift, encrypt) {
  const code = char.charCodeAt(0);
  const isUpper = code >= 65 && code <= 90;
  const isLower = code >= 97 && code <= 122;

  if (!isUpper && !isLower) return char;

  const base = isUpper ? 65 : 97;
  const direction = encrypt ? 1 : -1;
  const shifted = ((code - base + direction * shift + 26) % 26) + base;
  return String.fromCharCode(shifted);
}

/**
 * Encrypts a message using Caesar cipher.
 * @param {string} message
 * @param {number} shift
 * @returns {string}
 */
function encrypt(message, shift) {
  return [...message].map(c => shiftChar(c, shift, true)).join('');
}

/**
 * Decrypts a message using Caesar cipher.
 * @param {string} message
 * @param {number} shift
 * @returns {string}
 */
function decrypt(message, shift) {
  return [...message].map(c => shiftChar(c, shift, false)).join('');
}

/**
 * Builds the full alphabet substitution map for a given shift.
 * @param {number} shift
 * @returns {Array<{original: string, encoded: string}>}
 */
function buildAlphabetMap(shift) {
  return Array.from({ length: 26 }, (_, i) => {
    const original = String.fromCharCode(65 + i);
    const encoded  = shiftChar(original, shift, true);
    return { original, encoded };
  });
}
