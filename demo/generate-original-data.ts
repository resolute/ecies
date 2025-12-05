import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { demoFileCount, originalDir } from "./config.ts";

// Define the interface for our JSON data structure
interface UserData {
	first_name: string;
	last_name: string;
	email: string;
	ip_address: string;
	timestamp: string;
	user_agent: string;
}

// Helper functions to generate random IP addresses using function declarations and Web Crypto
function generateRandomIpv4(): string {
	const buffer = new Uint8Array(4);
	// Use the Web Crypto API to fill the buffer with random values
	crypto.getRandomValues(buffer);
	return Array.from(buffer).join(".");
}

function generateRandomIpv6(): string {
	const buffer = new Uint16Array(8);
	// Use the Web Crypto API to fill the buffer with random values
	crypto.getRandomValues(buffer);
	return Array.from(buffer)
		.map((val) => val.toString(16).padStart(4, "0"))
		.join(":");
}

// Sample data for generating realistic values
const firstNames: string[] = [
	"John",
	"Jane",
	"Peter",
	"Susan",
	"Michael",
	"Emily",
	"David",
	"Linda",
	"Robert",
	"Patricia",
];
const lastNames: string[] = [
	"Smith",
	"Jones",
	"Williams",
	"Brown",
	"Davis",
	"Miller",
	"Wilson",
	"Moore",
	"Taylor",
	"Anderson",
];
const domains: string[] = ["example.com", "test.com", "fake.org", "sample.net", "mydomain.io"];
const userAgents: string[] = [
	"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/58.0.3029.110 Safari/537.36",
	"Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/14.0.3 Safari/605.1.15",
	"Mozilla/5.0 (iPhone; CPU iPhone OS 13_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/13.1.1 Mobile/15E148 Safari/604.1",
	"Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/88.0.4324.96 Safari/537.36",
	"Mozilla/5.0 (Windows NT 6.1; WOW64; rv:54.0) Gecko/20100101 Firefox/54.0",
];

function generateSampleData(): UserData {
	const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
	const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
	const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${
		domains[Math.floor(Math.random() * domains.length)]
	}`;
	const ipAddress = Math.random() > 0.5 ? generateRandomIpv4() : generateRandomIpv6();
	const userAgent = userAgents[Math.floor(Math.random() * userAgents.length)];

	// Generate a random timestamp in the last 10 years and format it
	const now = new Date();
	const tenYearsAgo = new Date(now.getFullYear() - 10, now.getMonth(), now.getDate());
	const randomDate = new Date(
		tenYearsAgo.getTime() + Math.random() * (now.getTime() - tenYearsAgo.getTime())
	);
	const timestamp = randomDate.toISOString();

	return {
		first_name: firstName,
		last_name: lastName,
		email: email,
		ip_address: ipAddress,
		timestamp: timestamp,
		user_agent: userAgent,
	};
}

// Create a directory to store the generated json files.
mkdirSync(originalDir, { recursive: true });

for (let i = 0; i < demoFileCount; i++) {
	const data: UserData = generateSampleData();
	const filePath: string = join(originalDir, `sample_data_${i + 1}.json`);
	// Convert the TypeScript object to a pretty-printed JSON string and write it to a file.
	writeFileSync(filePath, JSON.stringify(data, null, 4));
}

console.log(
	`✅ Successfully generated ${demoFileCount} JSON files in the '${originalDir}' directory.`
);
