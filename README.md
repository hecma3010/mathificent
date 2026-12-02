# Mathificent

Timed math-facts practice game

## Features

- The player selects the operation and the maximum number before starting
- Each round generates an equation with random operands within that range
- Answers are entered with an on-screen number pad or the physical keyboard
- A Clear button wipes the current answer
- A correct answer increases the score and the next equation loads automatically after a short delay
- A countdown timer runs for the length of the game
- When the timer reaches zero, a Time's Up screen shows the final score and a restart option

## Tech stack

- React 19.x
- Vite 8.x
- React Router 8.x
- Bootstrap 5.x
- ESLint 10.x

## Running locally

```bash
npm install
npm run dev
```

Open the URL printed by Vite.

## Building for production

`npm run build` — compiles the application and outputs the optimized static files to the `dist/` folder. That is what gets uploaded to a server; the browser does not understand JSX.

`npm run preview` — starts a local server that serves the contents of `dist/`, so it must run after a build. It is not the development server: there is no hot reload and no debugging code. It is the final check before deploying, to see exactly what the user will see.
