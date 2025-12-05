/** @type {import("prettier").Config} */
const config = {
	printWidth: 100,
	proseWrap: "always",
	semi: true,
	singleQuote: false,
	tabWidth: 2,
	trailingComma: "es5",
	useTabs: true,
	overrides: [
		{
			files: [".*", "*.json", "*.md", "*.toml", "*.yml"],
			options: {
				useTabs: false,
			},
		},
	],
};

module.exports = config;
