export function createAnalyser(stream: MediaStream) {
  const ctx = new AudioContext();
  const source = ctx.createMediaStreamSource(stream);
  const analyser = ctx.createAnalyser();

  analyser.fftSize = 256;
  analyser.smoothingTimeConstant = 0.85;

  source.connect(analyser);

  return {
    analyser,
    data: new Uint8Array(analyser.frequencyBinCount)
  };
}
