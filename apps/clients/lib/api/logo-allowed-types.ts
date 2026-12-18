export const ALLOWED_CONTENT_TYPES = new Set([
  "image/png",
  // "image/jpeg",
  // "image/webp",
  // "image/gif",
]);

/** For file inputs. */
export const LOGO_ACCEPT = [...ALLOWED_CONTENT_TYPES].join(",");

export const LOGO_MAX_SIZE = 2 * 1024 * 1024; // 2 MB

const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

/** Reads the file's first bytes, so a renamed file can't pass as a PNG. */
export const isPng = (bytes: Uint8Array) =>
  PNG_SIGNATURE.every((byte, index) => bytes[index] === byte);
