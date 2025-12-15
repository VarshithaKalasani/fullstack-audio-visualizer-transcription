let ws: WebSocket;

export function initSocket(onMessage: (text: string) => void) {
  ws = new WebSocket("ws://localhost:8080/ws/audio");

  ws.onmessage = (event) => onMessage(event.data);
}

export function sendAudio(chunk: ArrayBuffer) {
  if (ws?.readyState === WebSocket.OPEN) {
    ws.send(chunk);
  }
}
