export async function setupMicrophone(
  onChunk: (chunk: ArrayBuffer) => void
) {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const audioContext = new AudioContext({ sampleRate: 16000 });

  await audioContext.audioWorklet.addModule("/audio-worklet-processor.js");

  const source = audioContext.createMediaStreamSource(stream);
  const worklet = new AudioWorkletNode(audioContext, "pcm-processor");

  worklet.port.onmessage = (e) => onChunk(e.data);

  source.connect(worklet);
}
