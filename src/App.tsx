import { useEffect, useState } from "react";
import { setupMicrophone } from "./audio/microphone";
import { createAnalyser } from "./audio/analyser";
import CircularEqualizer from "./visualizer/CircularEqualizer";
import Transcript from "./components/Transcript";
import { initSocket, sendAudio } from "./websocket/socket";

export default function App() {
  const [audio, setAudio] = useState<any>(null);
  const [text, setText] = useState("");

  useEffect(() => {
    async function init() {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const analyser = createAnalyser(stream);

      initSocket(setText);
      setupMicrophone(sendAudio);

      setAudio(analyser);
    }

    init();
  }, []);

  if (!audio) return <p className="text-white">Initializing...</p>;

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center text-white">
      <CircularEqualizer analyser={audio.analyser} data={audio.data} />
      <Transcript text={text} />
    </div>
  );
}
