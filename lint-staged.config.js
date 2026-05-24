// Note: filenames are quoted because this project's path contains spaces
// ("Claude Code Projects"). Without quoting, lint-staged splits paths on spaces.
const quote = (filenames) => filenames.map((f) => `"${f}"`).join(' ');

module.exports = {
  '**/*.json': (filenames) => [`prettier --write ${quote(filenames)}`],
  '**/*.{js,jsx,ts,tsx}': (filenames) => [
    `eslint ${quote(filenames)} --fix`,
    `prettier --write ${quote(filenames)}`,
    'tsc',
  ],
  '**/*.{css,scss}': (filenames) => [`prettier --write ${quote(filenames)}`],
};
