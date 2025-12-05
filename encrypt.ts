import { asymmetricAlgorithm, ivLength, symmetricAlgorithm } from "./config.ts";

async function encrypt(publicJwkString: string, payload: Uint8Array<ArrayBuffer> | string) {
	const unencryptedPayloadBytes =
		typeof payload === "string" ? new TextEncoder().encode(payload) : payload;

	const recipientPublicKey = await crypto.subtle.importKey(
		"jwk",
		JSON.parse(publicJwkString),
		asymmetricAlgorithm,
		false, // not extractable
		[] // no key usages needed for the public key in derivation
	);

	// 1. Generate a new, single-use (ephemeral) key pair for this message
	const ephemeralKeyPair = await crypto.subtle.generateKey(
		asymmetricAlgorithm,
		true, // extractable
		["deriveKey"]
	);

	// 2. Derive the symmetric key using the sender's private key and recipient's public key
	// This uses the Elliptic Curve Diffie-Hellman (ECDH) key agreement protocol.
	const symmetricKey = await crypto.subtle.deriveKey(
		{ name: "ECDH", public: recipientPublicKey },
		ephemeralKeyPair.privateKey, // The sender's ephemeral private key
		symmetricAlgorithm, // Algorithm to derive a key for
		true, // extractable
		["encrypt"] // Key usages for the derived key
	);

	// 3. Encrypt the payload with the newly derived AES-GCM key
	const iv = crypto.getRandomValues(new Uint8Array(ivLength));
	const encryptedPayload = await crypto.subtle.encrypt(
		{ name: symmetricAlgorithm.name, iv: iv },
		symmetricKey,
		unencryptedPayloadBytes
	);

	// 4. ⭐ BUNDLE: Export the sender's ephemeral public key
	const ephemeralPublicKeyRaw = await crypto.subtle.exportKey("raw", ephemeralKeyPair.publicKey);

	// Define the structure of our single data blob:
	// [ Ephemeral Public Key (65 bytes for P-256 raw) | IV (12 bytes) | Ciphertext (variable) ]
	const pubKeyLength = ephemeralPublicKeyRaw.byteLength;

	const finalPayload = new Uint8Array(pubKeyLength + ivLength + encryptedPayload.byteLength);
	finalPayload.set(new Uint8Array(ephemeralPublicKeyRaw), 0);
	finalPayload.set(iv, pubKeyLength);
	finalPayload.set(new Uint8Array(encryptedPayload), pubKeyLength + ivLength);

	return finalPayload;
}

export default encrypt;
