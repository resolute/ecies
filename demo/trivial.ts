import { readFile } from "fs/promises";
import decrypt from "../decrypt.ts";
import encrypt from "../encrypt.ts";
import { privateJwkFilename, publicJwkFilename } from "./config.ts";

const privateJwk = await readFile(privateJwkFilename, "utf-8");
const publicJwk = await readFile(publicJwkFilename, "utf-8");

const secretMessageSent = "This is a top secret message!";
console.log(`Original Secret Message: "${secretMessageSent}"`);

const encryptedPayload = await encrypt(publicJwk, secretMessageSent);
console.log(`Encrypted Payload (Uint8Array):`, encryptedPayload);

const decryptedPayload = await decrypt(privateJwk, encryptedPayload);

const secretMessageReceived = new TextDecoder().decode(decryptedPayload);
if (secretMessageReceived !== secretMessageSent) {
	throw new Error("Decrypted message does not match the original!");
}
console.log(`✅ Successfully Decrypted Payload: "${secretMessageReceived}"`);
