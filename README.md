# GameVault

GameVault is an Angular front end connected to an Express, TypeScript, and MySQL REST API. It supports listing, creating, reading, updating, deleting, searching, and filtering video game records.

## Run the API

1. Create the MySQL database using `GameVault/server/database/gamevault.sql`.
2. In `GameVault/server`, create a `.env` file with your database settings.
3. Run `npm install` and then `npm run dev`.
4. The API runs at `http://localhost:3000`.

## Run Angular

From the project root:

```bash
npm install
npm start
```

Open `http://localhost:4200`.

## Required environment variables for the API

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=gamevault
PORT=3000
```
