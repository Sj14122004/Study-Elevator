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
Study-Elevator/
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
├── docs/screenshots/               Screenshots used in this README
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

### 1. Get the code

Clone the repository:

```bash
git clone https://github.com/Sj14122004/Study-Elevator.git
cd Study-Elevator
```

Or unzip `Study-Elevator.zip` and open the `Study-Elevator` folder.

### 2. Backend

```bash
cd server
npm install
cp .env.example .env
```

On Windows Command Prompt, use `copy .env.example .env` instead of `cp`.

Open `server/.env` and set `MONGODB_URI` to your MongoDB connection string:

| Database | Example value |
|---|---|
| Local MongoDB | `mongodb://127.0.0.1:27017/career-dashboard` |
| MongoDB Atlas | `mongodb+srv://<username>:<password>@<cluster-url>/career-dashboard` |

Then start the server:

```bash
npm run dev
```

You should see `Connected to MongoDB` and `Server running on http://localhost:5000`. Check it at `http://localhost:5000/api/health`, which returns `{"status":"ok"}`.

### 3. Frontend

Open a second terminal in the project folder:

```bash
cd client
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:5173` in your browser. The database starts empty, so add a student using the form.

### 4. Production build (optional)

```bash
cd client
npm run build
```

The built files are created in `client/dist`. Start the backend without auto-reload using `npm start` in the `server` folder.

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

## Screenshots

### Desktop

![Dashboard on desktop](docs/screenshots/desktop.png)

### Search and filters

Searching for "a" in Class XII returns only the matching students.

![Search and filters in use](docs/screenshots/search-and-filter.png)

### Form validation

Each field shows its own error message when the input is invalid.

![Form validation errors](docs/screenshots/validation.png)

### Mobile

<img src="docs/screenshots/mobile.png" alt="Dashboard on mobile" width="320">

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

## Challenges and Solutions

**1. Deciding where search and filtering should run**
I first filtered students in the browser, which was quick to build but meant sending every record to the client. That would not scale to a large school. I moved search and filtering to the server: `GET /api/students` now accepts `search`, `studentClass` and `stream`, and MongoDB returns only the matching students.

**2. Too many requests while typing**
Once search ran on the server, every keystroke sent a new request. I added a small `useDebouncedValue` hook so the search waits 300 ms after the user stops typing before calling the API.

**3. Old search results replacing new ones**
When typing fast, an older, slower response could arrive after a newer one and show the wrong list. In the data-loading effect, each request is marked as stale when a newer one starts, and stale responses are ignored.

**4. Unsafe characters in the search box**
Search uses a case-insensitive MongoDB regular expression, so input such as `.*` or `(` could match everything or cause errors. I escape special characters before building the query, so the search text is always treated as plain text.

**5. Validating query parameters in Express 5**
In Express 5, `request.query` is read-only, so the cleaned values from validation could not be written back to it. I store the validated filters on `request.filters` instead and use them in the controller.

**6. Keeping validation consistent**
The form checks input in the browser for instant feedback, and the server checks it again with Zod, because the API can be called directly. The server returns errors per field, and the form shows each one under the matching input.

**7. Keeping the list correct after changes**
With filters active, a newly added or edited student might no longer match the current view. After every add, edit or delete, the list reloads from the server with the current filters, so it always shows the right students.

**8. Protecting database credentials**
The MongoDB connection string lives only in `server/.env`, which is listed in `.gitignore`. The repository includes `.env.example` files with placeholder values so others can set up the project without seeing real credentials.
