import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { encryptedDir, originalDir, publicJwkFilename } from "./config.ts";
import encrypt from "../encrypt.ts";

const publicJwk = await readFile(publicJwkFilename, "utf-8");
for (const originalFilename of await readdir(originalDir)) {
	const originalData = await readFile(join(originalDir, originalFilename));
	const encryptedData = await encrypt(publicJwk, originalData);
	const encryptedFilename = `${originalFilename}.enc`;
	await mkdir(encryptedDir, { recursive: true });
	await writeFile(join(encryptedDir, encryptedFilename), encryptedData);
	console.log(
		`✅ Encrypted and saved: ${encryptedFilename} (${originalData.byteLength} → ${encryptedData.byteLength} bytes)`
	);
}
