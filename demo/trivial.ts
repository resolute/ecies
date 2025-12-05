import { readFile } from "fs/promises";
import decrypt from "../decrypt.ts";
import encrypt from "../encrypt.ts";
import { privateJwkFilename, publicJwkFilename } from "./config.ts";

const privateJwk = await readFile(privateJwkFilename, "utf-8");
const publicJwk = await readFile(publicJwkFilename, "utf-8");

const exampleSecretMessageSent = `This is a top secret number ${Math.round(
	Math.random() * 100_000
)}`;
console.log(`Original Secret Message: "${exampleSecretMessageSent}"`);

const encryptedPayload = await encrypt(publicJwk, exampleSecretMessageSent);
console.log(`Encrypted Payload (Uint8Array):`, encryptedPayload);

const decryptedPayload = await decrypt(privateJwk, encryptedPayload);

const secretMessageReceived = new TextDecoder().decode(decryptedPayload);
if (secretMessageReceived !== exampleSecretMessageSent) {
	throw new Error("Decrypted message does not match the original!");
}
console.log(`✅ Successfully Decrypted Payload: "${secretMessageReceived}"`);
