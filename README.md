# Astra Gemini Desktop Assistant

A production-shaped AI desktop assistant built with Next.js 15, Electron, TypeScript, Tailwind CSS, Framer Motion, Zustand, React Query, Web Speech API, and Google Gemini.

## Features

- Gemini 2.5 Flash by default, Gemini 2.5 Pro selectable
- English, Hindi, and Hinglish conversation handling
- Voice input through SpeechRecognition and voice output through SpeechSynthesis
- Structured intent parsing for desktop actions
- Windows Electron automation for apps, websites, Google search, folders, files, and WhatsApp Web
- Local memory for chat, settings, command history, favorite behavior, and app launch counts
- Futuristic black, purple, neon glass UI with animated orb and waveform

## Setup

```bash
npm install
cp .env.example .env.local
```

Add your Gemini key:

```bash
GEMINI_API_KEY=your_google_gemini_api_key
```

You can also paste an API key into the in-app Settings page. That key is persisted locally in browser storage.

## Run Web App

```bash
npm run dev
```

Open `http://localhost:3000`.

## Run Desktop App

```bash
npm run desktop
```

The Electron shell exposes a secure preload API for desktop commands. Browser mode can still open websites, Google searches, and WhatsApp Web, but app/folder/file automation requires Electron.

## Voice Notes

The app uses the Web Speech API. Best support is available in Chromium runtimes. Set language to:

- `Auto detect` for dynamic English/Hindi/Hinglish behavior
- `English` for `en-US`
- `Hindi / Hinglish` for `hi-IN`

## Example Commands

- `Open YouTube`
- `Chrome open karo`
- `Search Google for Gemini 2.5 Flash`
- `Rahul ko WhatsApp pe hello bhejo`
- `Open downloads folder`
- `VS Code open karo`

## Architecture

```text
src/
  app/              Next.js App Router pages and API routes
  ai/               Gemini service and intent parsing
  automation/       Renderer-side action executor
  components/       Shell, orb, waveform, UI primitives
  electron/         Electron main and preload process
  features/         Chat, voice, settings, history modules
  hooks/            Speech recognition and toast hooks
  services/         Browser API clients
  store/            Zustand persisted assistant state
  types/            Shared TypeScript contracts
  utils/            IDs and language helpers
  voice/            Speech synthesis helpers
```
