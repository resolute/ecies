import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { asymmetricAlgorithm } from "../config.ts";
import { privateJwkFilename, publicJwkFilename } from "./config.ts";

const keyPair = await crypto.subtle.generateKey(
    asymmetricAlgorithm,
    true, // extractable
    ["deriveKey"],
);

const exportedPublicKeyJwk = await crypto.subtle.exportKey(
    "jwk",
    keyPair.publicKey,
);

const exportedPrivateKeyJwk = await crypto.subtle.exportKey(
    "jwk",
    keyPair.privateKey,
);

export const publicJwk = JSON.stringify(exportedPublicKeyJwk);
export const privateJwk = JSON.stringify(exportedPrivateKeyJwk);

await mkdir(dirname(privateJwkFilename), { recursive: true });
await mkdir(dirname(publicJwkFilename), { recursive: true });
await writeFile(privateJwkFilename, privateJwk);
await writeFile(publicJwkFilename, publicJwk);

console.log(
    `✅ Generated and saved ${privateJwkFilename} and ${publicJwkFilename}`,
);
