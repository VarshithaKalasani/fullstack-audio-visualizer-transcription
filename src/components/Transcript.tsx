export default function Transcript({ text }: { text: string }) {
  return (
    <div className="mt-4 p-4 bg-gray-900 rounded w-96 text-green-400">
      <h3 className="font-semibold mb-2">Live Transcription</h3>
      <p>{text || "Listening..."}</p>
    </div>
  );
}
