# Mongoose Practice (`Book` API)

A modular REST API built with **Node.js (ESM)**, **Express 5**, **Mongoose**, **Zod**, and **dotenv** using an MVC folder structure (`config`, `models`, `validators`, `middlewares`, `controllers`, `routes`).

---

## Packages Used

| Package | Version | Role |
| :--- | :--- | :--- |
| `express` | `^5.3.0` | HTTP server, routing, JSON parsing, and middleware pipeline |
| `mongoose` | `^9.13.6` | MongoDB ODM for connecting to MongoDB, defining schemas (`Book`), and querying documents |
| `dotenv` | `^18.0.10` | Loads environment variables (`MONGO_URI`) from `.env` via `import 'dotenv/config'` |
| `zod` | `^4.6.7` | Runtime request body validation (`createBookSchema`, `updateBookSchema`, `bookIdSchema`) |
| `nodemon` *(dev tool)* | global or dev | Auto-restarts the server on file changes when running `npm run dev` |

---

## Installation

### Option 1: Clone & Install Existing Dependencies

```bash
git clone https://github.com/Cr8tiveDav/mongoose-practice.git
cd mongoose-practice
npm install
```

### Option 2: Install Packages From Scratch (New Project)

1. Initialize a Node.js project and enable ES Modules (`"type": "module"` in `package.json`):
   ```bash
   npm init -y
   npm pkg set type=module
   ```

2. Install all runtime dependencies in one command:
   ```bash
   npm install express mongoose dotenv zod
   ```
   Or install them individually:
   ```bash
   npm install express
   npm install mongoose
   npm install dotenv
   npm install zod
   ```

3. *(Optional)* Install `nodemon` for auto-reloading during development:
   ```bash
   npm install -D nodemon
   # or globally:
   npm install -g nodemon
   ```

---

## Environment Configuration

Create a `.env` file in the project root and set your MongoDB connection string:

```env
MONGO_URI=mongodb://localhost:27017/bookstore
```

*(Or replace with your MongoDB Atlas connection URI.)*

---

## Running the Server

```bash
# Development (with nodemon auto-reload)
npm run dev

# Standard Node.js
node app.js
```

The server listens on `http://localhost:3000`.

---

## Project Structure

```text
mongoose-practice/
├── config/
│   └── db.js                 # Mongoose connection helper (MONGO_URI)
├── models/
│   └── Books.js              # Book Mongoose schema & model
├── validators/
│   └── bookValidator.js      # Zod validation schemas
├── middlewares/
│   └── validate.js           # Reusable Zod request validation middleware
├── controllers/
│   └── bookController.js     # Route handler logic
├── routes/
│   └── bookRoutes.js         # Express router (/api/v1/books)
├── app.js                    # Express app entry point
├── .env                      # Local environment variables (gitignored)
└── package.json
```

---

## API Endpoints

Base URL: `http://localhost:3000/api/v1/books`

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/v1/books/create` | Validate and create a new book |

### Example Request

```bash
curl -X POST http://localhost:3000/api/v1/books/create \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Clean Code",
    "author": "Robert C. Martin",
    "pages": 464,
    "genres": ["programming", "software-engineering"],
    "rating": 9
  }'
```
