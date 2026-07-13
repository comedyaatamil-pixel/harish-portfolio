export default function Logo() {
  return (
    <svg
      width="70"
      height="70"
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="blueGradient" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0A2FAF" />
          <stop offset="100%" stopColor="#3BA9FF" />
        </linearGradient>
      </defs>

      {/* Left Top */}
      <polygon
        points="60,20 95,20 82,95 48,115"
        fill="url(#blueGradient)"
      />

      {/* Left Bottom */}
      <polygon
        points="48,122 82,102 70,180 35,180"
        fill="url(#blueGradient)"
      />

      {/* Middle Bar */}
      <polygon
        points="48,122 145,72 135,102 70,137"
        fill="url(#blueGradient)"
      />

      {/* Right Bar */}
      <polygon
        points="145,20 180,20 160,180 125,180"
        fill="url(#blueGradient)"
      />
    </svg>
  );
}