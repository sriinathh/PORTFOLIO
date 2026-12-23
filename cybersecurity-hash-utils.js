(() => {
  function toBytes(input) {
    if (typeof input === "string") return new TextEncoder().encode(input);
    if (input instanceof Uint8Array) return input;
    if (input instanceof ArrayBuffer) return new Uint8Array(input);
    if (ArrayBuffer.isView(input)) {
      return new Uint8Array(input.buffer, input.byteOffset, input.byteLength);
    }
    throw new TypeError("Hash input must be text, an ArrayBuffer, or a typed array.");
  }

  function toHex(bytes) {
    return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
  }

  function md5Hex(input) {
    const bytes = toBytes(input);
    const words = [];
    for (let i = 0; i < bytes.length; i += 1) {
      words[i >> 2] |= bytes[i] << ((i % 4) * 8);
    }
    words[bytes.length >> 2] |= 0x80 << ((bytes.length % 4) * 8);
    const bitLength = bytes.length * 8;
    const wordLength = (((bytes.length + 8) >> 6) + 1) * 16;
    while (words.length < wordLength) words.push(0);
    words[wordLength - 2] = bitLength >>> 0;
    words[wordLength - 1] = Math.floor(bitLength / 0x100000000);

    const constants = [];
    for (let i = 0; i < 64; i += 1) {
      constants[i] = Math.floor(Math.abs(Math.sin(i + 1)) * 0x100000000) >>> 0;
    }
    const shifts = [
      7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
      5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
      4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
      6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21
    ];

    let a0 = 0x67452301;
    let b0 = 0xefcdab89;
    let c0 = 0x98badcfe;
    let d0 = 0x10325476;

    for (let i = 0; i < wordLength; i += 16) {
      let a = a0;
      let b = b0;
      let c = c0;
      let d = d0;
      for (let j = 0; j < 64; j += 1) {
        let value;
        let wordIndex;
        if (j < 16) {
          value = (b & c) | (~b & d);
          wordIndex = j;
        } else if (j < 32) {
          value = (d & b) | (~d & c);
          wordIndex = (5 * j + 1) % 16;
        } else if (j < 48) {
          value = b ^ c ^ d;
          wordIndex = (3 * j + 5) % 16;
        } else {
          value = c ^ (b | ~d);
          wordIndex = (7 * j) % 16;
        }

        const previousD = d;
        d = c;
        c = b;
        const sum = (a + value + constants[j] + (words[i + wordIndex] || 0)) >>> 0;
        b = (b + ((sum << shifts[j]) | (sum >>> (32 - shifts[j])))) >>> 0;
        a = previousD;
      }
      a0 = (a0 + a) >>> 0;
      b0 = (b0 + b) >>> 0;
      c0 = (c0 + c) >>> 0;
      d0 = (d0 + d) >>> 0;
    }

    const digest = [a0, b0, c0, d0].flatMap((word) => [
      word & 0xff,
      (word >>> 8) & 0xff,
      (word >>> 16) & 0xff,
      (word >>> 24) & 0xff
    ]);
    return toHex(digest);
  }

  function isWebCryptoAvailable() {
    return Boolean(window.crypto && window.crypto.subtle && typeof TextEncoder === "function");
  }

  async function digestHex(algorithm, input) {
    const normalized = String(algorithm).toUpperCase().replace("-", "");
    const supported = { SHA1: "SHA-1", SHA256: "SHA-256" };
    if (!supported[normalized]) throw new TypeError("Only SHA-1 and SHA-256 are supported by this digest helper.");
    if (!isWebCryptoAvailable()) throw new Error("Web Crypto is unavailable in this browser context.");

    const digest = await window.crypto.subtle.digest(supported[normalized], toBytes(input));
    return toHex(new Uint8Array(digest));
  }

  window.CybersecurityHashUtils = Object.freeze({
    md5Hex,
    digestHex,
    isWebCryptoAvailable
  });
})();
