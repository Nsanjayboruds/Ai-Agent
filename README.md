# AI-Agent

A voice-interactive AI assistant built with React and Vite, featuring natural conversation and smart responses using advanced AI models.

## Demo

Live site: [ai-agent-sand-one.vercel.app](https://ai-agent-sand-one.vercel.app/)

## Features

- **Voice Interaction:** Talk naturally with the AI assistant using your microphone.
- **Smart Responses:** Get intelligent answers to your questions, day or night.
- **Conversational UI:** Easy-to-use chat interface supporting both voice and text.
- **24/7 Availability:** The assistant is always ready to help.
- **Powered by ElevenLabs Conversational AI** and Google Gemini models.

## How to Use

1. Click **"Show Assistant"** to open the chat interface.
2. Allow microphone permissions when prompted by your browser.
3. Start speaking to ask questions or have a conversation.
4. The AI will respond with both voice and text.
5. Click **"Hide Assistant"** when you're finished.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v14 or later)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

```bash
git clone https://github.com/Nsanjayboruds/Ai-Agent.git
cd Ai-Agent
npm install
```

### Running Locally

```bash
npm run dev
```
Then open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

## Project Structure

- `src/App.jsx` — Main App component, UI, and assistant logic.
- `src/components/ChatWindow.jsx` — Chat window for voice/text interaction.
- `src/App.css` — Styling.

## Environment Variables

- Set your **Google Gemini API key** in a `.env` file as `VITE_GEMINI_API_KEY`.

## License

This project is for learning and demonstration purposes.

---

> Powered by ElevenLabs Conversational AI and Google Gemini.
