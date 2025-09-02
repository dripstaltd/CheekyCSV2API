# CheekyCSV2API
Node/Express.js Server to read stream csv files to JSON array for fast API use.

## Project Structure

<p class="has-line-data" data-line-start="0" data-line-end="21">csv-api/                  # Root<br>
├─ src/                   # Source<br>
│  ├─ app.js              # Express app setup (CORS, routers, health check)<br>
│  ├─ server.js           # Entry point that starts the Express server<br>
│  ├─ routes/             # API route definitions<br>
│  │  └─ csv.router.js    # CSV API router (handles /api/csv/* endpoints)<br>
│  └─ services/           # Business logic / helper modules<br>
│     └─ csvStream.service.js  # Streams CSV files as JSON arrays, currently using PapaParse<br>
│<br>
├─ data/                  # Default folder for CSV files (can be changed with DATA_DIR env var) - for testing.<br>
│  └─ users.csv           # Example CSV file (files)<br>
│<br>
├─ tests/                 # TEESTING<br>
│  └─ csv.e2e.test.js     # End-to-end test for CSV API currently using Supertest, may switch to Mocha/Chai or Jest<br>
│<br>
├─ .eslintrc.cjs          # ESLint config (linting rules)<br>
├─ .prittierrc.js         # ESLint config (linting rules)<br>
├─ .gitignore             # Ignore node_modules, env, etc.<br>
├─ .env                   # Enviroment variables<br>
├─ package.json           # NPM scripts, dependencies, metadata<br>
└─ <a href="http://README.md">README.md</a>              # Project documentation, bootstrapping, help</p>

