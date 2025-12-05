import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { decryptedDir, encryptedDir, privateJwkFilename } from "./config.ts";
import decrypt from "../decrypt.ts";

const privateJwk = await readFile(privateJwkFilename, "utf-8");
for (const encryptedFilename of await readdir(encryptedDir)) {
	const encryptedData = await readFile(join(encryptedDir, encryptedFilename));
	const decryptedData = await decrypt(privateJwk, encryptedData);
	const decryptedFilename = encryptedFilename.replace(/\.enc$/, "");
	await mkdir(decryptedDir, { recursive: true });
	await writeFile(join(decryptedDir, decryptedFilename), decryptedData);
	console.log(
		`✅ Decrypted and saved: ${decryptedFilename} (${encryptedData.byteLength} → ${decryptedData.byteLength} bytes)`
	);
}
