const MAX_BYTES = 48 * 1024;
const SIZE = 256;
const PREFIX = "data:image/jpeg;base64,";

// Restrict the stored value to a small canonical JPEG data URL with the expected
// dimensions. This is a structural check, not a complete JPEG decoder.
function isValidProfilePicture(value) {
  if (typeof value !== "string" || !value.startsWith(PREFIX) ||
      value.length > PREFIX.length + Math.ceil(MAX_BYTES / 3) * 4) return false;

  const encoded = value.slice(PREFIX.length);
  if (!encoded || encoded.length % 4 !== 0 ||
      !/^[A-Za-z0-9+/]+={0,2}$/.test(encoded)) return false;

  const bytes = Buffer.from(encoded, "base64");
  if (bytes.length < 20 || bytes.length > MAX_BYTES ||
      bytes.toString("base64") !== encoded ||
      bytes[0] !== 0xff || bytes[1] !== 0xd8 ||
      bytes[bytes.length - 2] !== 0xff || bytes[bytes.length - 1] !== 0xd9) return false;

  let offset = 2;
  let foundFrame = false;
  while (offset < bytes.length - 2) {
    if (bytes[offset++] !== 0xff) return false;
    while (offset < bytes.length && bytes[offset] === 0xff) offset++;
    const marker = bytes[offset++];
    if (marker === 0xd9 || marker === 0xd8 || marker === 0 || marker === 1 ||
        (marker >= 0xd0 && marker <= 0xd7) || offset + 2 > bytes.length) return false;

    const length = bytes.readUInt16BE(offset);
    if (length < 2 || offset + length > bytes.length - 2) return false;

    if (marker === 0xc0 || marker === 0xc2) {
      if (foundFrame || length < 11 || bytes[offset + 2] !== 8 ||
          bytes.readUInt16BE(offset + 3) !== SIZE ||
          bytes.readUInt16BE(offset + 5) !== SIZE) return false;
      const components = bytes[offset + 7];
      if (![1, 3].includes(components) || length !== 8 + 3 * components) return false;
      foundFrame = true;
    } else if (marker >= 0xc0 && marker <= 0xcf &&
               ![0xc4, 0xcc].includes(marker)) {
      return false;
    }

    if (marker === 0xda) {
      const components = bytes[offset + 2];
      return foundFrame && components >= 1 && components <= 3 &&
        length === 6 + 2 * components && offset + length < bytes.length - 2;
    }
    offset += length;
  }
  return false;
}

module.exports = { isValidProfilePicture };
