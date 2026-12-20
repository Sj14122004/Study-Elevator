# Student Career Exploration Dashboard

A responsive web app where students can add and manage their academic details and career interests.

## Tech Stack

| Layer | Technology | Reason |
|---|---|---|
| Frontend | React + Vite | Fast setup and quick reloads, and a single page app fits this project |
| Styling | Tailwind CSS | Easy responsive layouts for mobile and desktop |
| Backend | Node.js + Express | Simple, well-known framework for REST APIs |
| Validation | Zod | Clear, readable rules for every input field |
| Database | MongoDB Atlas + Mongoose | A student and their list of interests fit naturally in one document |
| Secrets | Environment variables | Credentials stay in `.env` files that are never committed |

## Project Structure

```
Study elevator/
├── client/                         React frontend
│   ├── src/
│   │   ├── components/             Form, search and filters, student list and cards
│   │   ├── constants/              Class, stream and interest options
│   │   ├── hooks/                  useStudents and useDebouncedValue
│   │   ├── services/               studentApi: calls to the backend
│   │   ├── utils/                  Form validation
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── .env.example
├── server/                         Express backend
│   ├── src/
│   │   ├── config/                 Database connection
│   │   ├── constants/              Allowed classes and streams
│   │   ├── controllers/            Logic for each API route
│   │   ├── middleware/             Body, query and id validation, 404 and error handling
│   │   ├── models/                 Mongoose Student model
│   │   ├── routes/                 API route definitions
│   │   ├── utils/                  HttpError and escapeRegex helpers
│   │   ├── validators/             Zod rules for student data
│   │   ├── app.js
│   │   └── server.js
│   └── .env.example
└── README.md
```

## Prerequisites

- Node.js 20.6 or later
- A MongoDB Atlas account (free tier) or a local MongoDB server

## Setup

### 1. Clone the repository

```bash
git clone <repository-url>
cd "Study elevator"
```

### 2. Backend

```bash
cd server
npm install
cp .env.example .env
```

Open `server/.env` and set `MONGODB_URI` to your MongoDB connection string. Then start the server:

```bash
npm run dev
```

The API runs at `http://localhost:5000`. Check it at `http://localhost:5000/api/health`.

### 3. Frontend

Open a second terminal:

```bash
cd client
npm install
cp .env.example .env
npm run dev
```

The app runs at `http://localhost:5173`.

## Environment Variables

**server/.env**

| Name | Description |
|---|---|
| `PORT` | Port for the API server, default `5000` |
| `MONGODB_URI` | MongoDB connection string |
| `CLIENT_URL` | Frontend address allowed by CORS |

**client/.env**

| Name | Description |
|---|---|
| `VITE_API_URL` | Base address of the backend API |

## API Endpoints

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description | Success |
|---|---|---|---|
| GET | `/health` | Server health check | 200 |
| GET | `/students` | Get all students, newest first. Supports search and filters | 200 |
| GET | `/students/:id` | Get one student | 200 |
| POST | `/students` | Add a student | 201 |
| PUT | `/students/:id` | Update a student | 200 |
| DELETE | `/students/:id` | Delete a student | 204 |

### Search and filters

`GET /students` accepts these optional query parameters. They can be combined.

| Parameter | Example | Description |
|---|---|---|
| `search` | `?search=aarav` | Students whose name contains the text, ignoring case |
| `studentClass` | `?studentClass=XI` | Students in class `XI` or `XII` |
| `stream` | `?stream=Commerce` | Students in one stream |

Example: `GET /api/students?search=an&studentClass=XII&stream=Commerce`

Searching and filtering run in MongoDB on the server, so only matching students are sent to the browser. The frontend waits 300 ms after the last keystroke before searching, to avoid a request on every key.

### Student object

```json
{
  "name": "Aarav Sharma",
  "studentClass": "XI",
  "stream": "Science PCM",
  "interests": ["Engineering", "Research"]
}
```

### Validation rules

| Field | Rule |
|---|---|
| `name` | Required, 2 to 60 characters, letters, spaces, dots, hyphens and apostrophes only |
| `studentClass` | `XI` or `XII` |
| `stream` | `Science PCM`, `Science PCB`, `Commerce` or `Arts/Humanities` |
| `interests` | A list of 1 to 20 items, each up to 40 characters; duplicates are removed |

### Error responses

Every error returns JSON with a `message`. Validation errors also return an `errors` object that maps each field to its problem.

| Status | When |
|---|---|
| 400 | Invalid fields, invalid JSON, invalid filter values or an invalid student id |
| 404 | Student or route not found |
| 500 | Unexpected server error (details are logged on the server, not sent to the client) |

```json
{
  "message": "Please fix the highlighted fields",
  "errors": {
    "name": "Name must be between 2 and 60 characters",
    "stream": "Stream must be one of: Science PCM, Science PCB, Commerce, Arts/Humanities"
  }
}
```

## Features

- Add a student with name, class, stream and areas of interest
- Pick from common interests or add custom ones
- View all registered students as cards
- Edit and delete students, with a confirmation before deleting
- Search by name and filter by class or stream, handled by the server
- Form errors shown under each field, checked both in the browser and on the server
- Responsive layout for mobile, tablet and desktop

## Documentation and Resources

- [Node.js documentation](https://nodejs.org/docs/latest/api/)
- [Express documentation](https://expressjs.com/)
- [React documentation](https://react.dev/)
- [Vite documentation](https://vite.dev/guide/)
- [Tailwind CSS documentation](https://tailwindcss.com/docs)
- [MongoDB documentation](https://www.mongodb.com/docs/)
- [MongoDB Atlas documentation](https://www.mongodb.com/docs/atlas/)
- [Mongoose documentation](https://mongoosejs.com/docs/)
- [Zod documentation](https://zod.dev/)
- [MDN Web Docs: Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [MDN Web Docs: HTTP response status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status)
