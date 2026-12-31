interface SettingsCatIllustrationProps {
  size?: number
}

export default function SettingsCatIllustration({
  size = 112
}: SettingsCatIllustrationProps): React.JSX.Element {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 160 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Gato descansando junto a un engranaje de ajustes"
    >
      {/* Engranaje metálico */}
      <g fill="#aeb4bc" stroke="#6f7782" strokeWidth="2">
        <path d="M116 28h8l2 7 6 2 6-4 6 6-4 6 2 6 7 2v8l-7 2-2 6 4 6-6 6-6-4-6 2-2 7h-8l-2-7-6-2-6 4-6-6 4-6-2-6-7-2v-8l7-2 2-6-4-6 6-6 6 4 6-2 2-7Z" />
        <circle cx="120" cy="58" r="8" fill="#eef0f3" />
      </g>

      {/* Sombra del gato */}
      <ellipse cx="72" cy="136" rx="50" ry="8" fill="#000000" opacity="0.08" />

      {/* Cuerpo acurrucado (estilo minimalista gris) */}
      <path
        d="M32 112C32 87 49 72 74 72C99 72 118 88 118 112C118 129 104 136 76 136C48 136 32 129 32 112Z"
        fill="#d5d9df"
        stroke="#6f7782"
        strokeWidth="2.5"
      />
      {/* Rayas suaves */}
      <path
        d="M92 79L86 92M105 87L96 99M112 102L101 108"
        stroke="#9aa2ad"
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {/* Cola enrollada */}
      <path
        d="M112 120C130 122 140 110 136 96C133 86 122 84 118 93"
        stroke="#8b949f"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <path
        d="M128 120L133 114M136 108L143 106"
        stroke="#6f7782"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Cabeza inclinada */}
      <path
        d="M48 70L45 46L66 59Z"
        fill="#c4cad2"
        stroke="#6f7782"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M97 69L102 46L80 59Z"
        fill="#c4cad2"
        stroke="#6f7782"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M51 64L50 53L61 60Z" fill="#e4b7b0" />
      <path d="M92 64L95 53L83 60Z" fill="#e4b7b0" />

      <ellipse cx="73" cy="83" rx="34" ry="29" fill="#e2e6eb" stroke="#6f7782" strokeWidth="2.5" />
      <ellipse cx="73" cy="94" rx="15" ry="10" fill="#f8f9fb" />

      {/* Ojos cerrados (descansando) */}
      <path
        d="M56 81C59 85 64 85 67 81M79 81C82 85 87 85 90 81"
        stroke="#4b525c"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path d="M70 92L76 92L73 95Z" fill="#d68d84" />
      <path
        d="M73 95V98M73 98C70 101 66 101 64 98M73 98C76 101 80 101 82 98"
        stroke="#6f7782"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M53 94L31 91M53 98L32 101M93 94L115 91M93 98L114 101"
        stroke="#6f7782"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  )
}
