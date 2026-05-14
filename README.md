# Techno-AI Frontend

Premium React + Vite chat interface for the Techno-AI RAG assistant.

## Setup

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Environment

| Variable | Description | Default |
|---|---|---|
| `VITE_API_BASE_URL` | Techno-AI backend URL | `http://localhost:8000` |

## Backend dependency

The backend (`../techno-ai`) must be running before starting the frontend.  
Start the backend with:

```bash
cd techno-ai
uvicorn src.main:app --reload
```

## Project structure

```
src/
  App.jsx              # Root component — chat state, API calls
  App.module.css       # Layout and empty-state styles
  components/
    ChatMessage.jsx    # Renders a single user or assistant bubble
    ChatInput.jsx      # Auto-growing textarea + send button
    TypingIndicator.jsx # Animated dots while waiting for response
    SuggestedQuestions.jsx # Starter question pills
  styles/
    global.css         # CSS reset, custom properties, scrollbar
  main.jsx             # ReactDOM entry point
```

## Build

```bash
npm run build    # outputs to dist/
npm run preview  # preview the production build locally
```
