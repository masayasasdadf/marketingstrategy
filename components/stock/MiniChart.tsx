"use client";

interface Props {
  data: { date: string; close: number }[];
  positive: boolean;
}

export default function MiniChart({ data, positive }: Props) {
  if (data.length < 2) return null;

  const closes = data.map((d) => d.close);
  const min = Math.min(...closes);
  const max = Math.max(...closes);
  const range = max - min || 1;

  const width = 300;
  const height = 80;
  const pad = 4;

  const points = closes.map((c, i) => {
    const x = pad + (i / (closes.length - 1)) * (width - pad * 2);
    const y = pad + ((max - c) / range) * (height - pad * 2);
    return `${x},${y}`;
  });

  const fillPoints = [
    `${pad},${height}`,
    ...points,
    `${width - pad},${height}`,
  ].join(" ");

  const color = positive ? "#16a34a" : "#dc2626";
  const fillColor = positive ? "#dcfce7" : "#fee2e2";

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-16">
      <polygon points={fillPoints} fill={fillColor} opacity="0.5" />
      <polyline
        points={points.join(" ")}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
