import { useEffect, useRef } from "react";

export default function CircularEqualizer({ analyser, data }: any) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;

    const draw = () => {
      analyser.getByteFrequencyData(data);
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const radius = 120;

      data.forEach((v: number, i: number) => {
        const angle = (i / data.length) * Math.PI * 2;
        const len = v * 0.6;

        ctx.strokeStyle = `hsl(${i * 3}, 100%, 60%)`;
        ctx.lineWidth = 2;

        ctx.beginPath();
        ctx.moveTo(
          cx + Math.cos(angle) * radius,
          cy + Math.sin(angle) * radius
        );
        ctx.lineTo(
          cx + Math.cos(angle) * (radius + len),
          cy + Math.sin(angle) * (radius + len)
        );
        ctx.stroke();
      });

      requestAnimationFrame(draw);
    };

    draw();
  }, []);

  return <canvas ref={canvasRef} width={400} height={400} />;
}
