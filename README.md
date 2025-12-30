# Chessio

Chessio is a real-time multiplayer chess game built with React, Node.js, and WebSockets.

## Features

- Real-time move synchronization between two players.
- Turn-based gameplay with move validation.
- Game state management (checkmate, stalemate, draw).
- A clean and intuitive user interface.

## Technologies Used

- **Frontend:**
  - React
  - TypeScript
  - Vite
  - Tailwind CSS
  - `chess.js` for chess logic
- **Backend:**
  - Node.js
  - TypeScript
  - `ws` for WebSocket communication
  - `chess.js` for server-side validation

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

- Node.js and npm installed on your machine.

### Installation & Setup

1. **Clone the repository:**

   ```sh
   git clone https://github.com/your-username/chess.git
   cd chess
   ```

2. **Install backend dependencies:**

   ```sh
   cd backend
   npm install
   ```

3. **Install frontend dependencies:**

   ```sh
   cd ../frontend
   npm install
   ```

### Running the Application

1. **Start the backend server:**

   From the `backend` directory, run:

   ```sh
   npm run dev
   ```

   The WebSocket server will start on `ws://localhost:8080`.

2. **Start the frontend development server:**

   From the `frontend` directory, run:

   ```sh
   npm run dev
   ```

   Open your browser and navigate to the URL provided by Vite (usually `http://localhost:5173`).

## Project Structure

```
/
├── backend/
│   ├── src/
│   │   ├── Game.ts
│   │   ├── GameManager.ts
│   │   └── index.ts
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/
    │   │   └── ChessBoard.tsx
    │   ├── hooks/
    │   │   └── useSocket.ts
    │   ├── pages/
    │   │   ├── game.tsx
    │   │   └── landing.tsx
    │   └── App.tsx
    └── package.json
```

## Available Scripts

### Backend (`/backend`)

- `npm run build`: Compiles the TypeScript code.
- `npm run start`: Starts the production server.
- `npm run dev`: Starts the development server with auto-recompilation.

### Frontend (`/frontend`)

- `npm run dev`: Starts the Vite development server.
- `npm run build`: Builds the app for production.
- `npm run lint`: Lints the source code.
- `npm run preview`: Previews the production build.

## Contributing

Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

Distributed under the ISC License.
