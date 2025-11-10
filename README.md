# ChefGem

A small React + Vite project that suggests recipes based on a list of ingredients using Google's Generative AI (Gemini). It provides a simple UI to enter ingredients and renders a markdown-formatted recipe returned by the AI.

## Highlights
- Uses Vite + React
- Integrates with the `@google/generative-ai` package to fetch recipe suggestions
- Markdown rendering via `react-markdown`

## Tech Stack
- React (v19 RC)
- Vite
- @google/generative-ai
- react-markdown

## Prerequisites
- Node.js (recommended >= 18)
- npm (or yarn/pnpm)

## Quickstart (PowerShell)
1. Clone the repo and change into the project directory:

```powershell
cd 'https://github.com/Daksh-Dixit21/ChefGem.git
```

2. Install dependencies:

```powershell
npm install
```

3. Create a `.env` file in the project root (see Environment variables below), then start the dev server:

```powershell
npm run dev
# or
npm start
```

4. Build for production:

```powershell
npm run build
```

5. Preview the production build locally:

```powershell
npm run preview
```

These scripts come from `package.json`:

- `dev` / `start` — runs Vite dev server
- `build` — creates a production build
- `preview` — previews the production build

## Environment variables

This project expects a Google Gemini API key to be available as an environment variable. The code (see `ai.js`) reads:

- `import.meta.env.VITE_GEMINI_API_KEY`

Create a `.env` file in the project root and add:

```env
VITE_GEMINI_API_KEY=your_real_api_key_here
```

Notes:
- When using Vite, env vars that should be exposed to the client must start with `VITE_`.
- Keep your API keys secret; do not commit `.env` to version control. Add `.env` to `.gitignore` if not already ignored.

## How it works (brief)
- `ai.js` builds a system prompt describing the assistant's role and passes the user's ingredient list to Gemini.
- A generative model (e.g., `gemini-2.5-flash`) generates markdown text describing a recipe.
- The UI components (in `components/`) render the markdown using `react-markdown`.

## Project structure

- `index.jsx` / `App.jsx` — app entry and main layout
- `Main.jsx` / `Header.jsx` — UI layout components
- `ai.js` — integration with `@google/generative-ai` (handles prompts & responses)
- `components/GemRecipe.jsx` — recipe display component
- `components/IngredientsList.jsx` — ingredient input component
- `recipeCode.md` — (notes/sample prompts or recipes)
- `images/` — assets used by the app
- `package.json` — scripts & dependencies

Explore the `components/` folder for the main UI pieces.

## Development tips
- To edit the global git editor so `git config --global --edit` opens VS Code:

```powershell
git config --global core.editor "code --wait"
```

- If you need to change the user identity for commits in this repo only:

```powershell
git config user.name "Your Name"
git config user.email "you@example.com"
```

## Contributing
- Feel free to open issues or pull requests.
- Keep changes focused and include a short description of what you changed and why.
- Add tests for non-trivial logic where possible.

