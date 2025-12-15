# Fullstack Audio Visualizer & Streaming Transcription

## Overview
This project implements a real-time fullstack system that captures live
microphone audio, visualizes it using a circular audio equalizer, and streams
audio chunks to a backend for low-latency transcription.

The assignment demonstrates real-time audio processing, streaming architecture,
and UI/UX analysis skills.

---

## Features
- Circular audio equalizer using Web Audio API + HTML Canvas
- Smooth 60 FPS animation reacting to live microphone input
- Audio chunk streaming using WebSockets
- Spring Boot backend designed for real-time transcription streaming
- UI/UX audit and enhancement suggestions for PrepXL website

---

## Tech Stack

### Frontend
- React + TypeScript (Vite)
- Web Audio API (AnalyserNode, AudioWorklet)
- HTML5 Canvas
- WebSocket (bi-directional streaming)
- Tailwind CSS (styling)

### Backend
- Java 17
- Spring Boot
- WebSocket-based streaming architecture
- Designed to be compatible with reactive (WebFlux) streaming models

---

## Architecture Summary
- Microphone audio is captured in the browser
- Frequency data is visualized in a circular equalizer using Canvas
- Raw PCM audio chunks are streamed to the backend via WebSocket
- Backend is structured to forward chunks to a speech-to-text service
  and stream partial transcriptions back to the client

---

## Current Status
The frontend and backend code structure is complete and follows a real-time
streaming architecture.

Due to tooling and environment constraints during final setup
(Node v22 + ESM + TypeScript configuration), the UI may not render as expected
locally in some environments. However:
- The full architecture
- Audio processing logic
- Streaming design
- Backend implementation