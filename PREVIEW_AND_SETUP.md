# Ajay's GitHub Profile setup
Requirements: Node.js 22+ and npm.

1. Run `npm install`.
2. Set a GitHub token locally: `export GITHUB_TOKEN="YOUR_TOKEN"`. Never commit the real token.
3. Run `npm run profile:build`.
4. Review the README and generated SVG cards.

GitHub Actions uses the repository-provided GITHUB_TOKEN with contents:write permission and refreshes the profile daily. Contribution counts, stars, followers, repository count and language distribution are fetched from GitHub. Until the first successful fetch, cards show neutral placeholders rather than invented numbers.

GitHub may sanitize SVG CSS in README rendering. Reduced-motion handling is included; verify the rendered result on GitHub.
