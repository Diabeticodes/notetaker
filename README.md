# NoteTaker Full-Stack App

📝 A simple full-stack application for creating, viewing, and deleting notes. This app demonstrates the use of modern frontend and backend technologies.

## Features

- Create, view, and delete notes.
- Dark mode toggle for better user experience.
- Responsive design for mobile and desktop.

## Technologies Used

### Frontend

- **React**: For building the user interface.
- **React Query**: For data fetching and state management.
- **Tailwind CSS**: For styling the application.
- **Vite**: For fast development and build tooling.

### Backend

- **Node.js**: For building the server.
- **Express.js**: For handling API routes.
- **MongoDB**: For storing notes data.

## Project Structure

```
notetaker/
├── client/       # Frontend code
│   ├── src/      # React components and app logic
│   ├── public/   # Static assets
│   └── ...       # Configuration files (Vite, Tailwind, etc.)
├── server/       # Backend code
│   ├── models/   # Mongoose models
│   ├── routes/   # API routes
│   └── server.js # Express server entry point
└── README.md     # Project documentation
```

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (running locally or a cloud instance)

### Clone the Repository

```bash
git clone https://github.com/your-username/notetaker-fullstack-app.git
cd notetaker-fullstack-app
```

### Backend Setup

1. Navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file and add your MongoDB connection string:
   ```env
   MONGO_URI=your-mongodb-connection-string
   ```
4. Start the server:
   ```bash
   npm start
   ```

### Frontend Setup

1. Navigate to the `client` directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

### Access the App

- Frontend: [http://localhost:5173](http://localhost:5173)
- Backend API: [http://localhost:5001/api/notes](http://localhost:5001/api/notes)

## API Endpoints

- `GET /api/notes`: Fetch all notes.
- `POST /api/notes`: Create a new note.
- `DELETE /api/notes/:id`: Delete a note by ID.

## Screenshots

_Add screenshots of the app here._

## License

This project is licensed under the MIT License. See the LICENSE file for details.
