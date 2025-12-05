export const asymmetricAlgorithm = { name: "ECDH", namedCurve: "P-256" } as const;
export const symmetricAlgorithm = { name: "AES-GCM", length: 256 } as const;
export const pubKeyLength = 65; // 65 bytes for P-256 raw public key
export const ivLength = 12; // 12 bytes for AES-GCM IV
