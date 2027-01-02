interface SchedulesCatIllustrationProps {
  size?: number
}

export default function SchedulesCatIllustration({
  size = 112
}: SchedulesCatIllustrationProps): React.JSX.Element {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 160 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Gato sentado junto a un calendario"
    >
      {/* Sombra */}
      <ellipse cx="78" cy="142" rx="48" ry="7" fill="#000000" opacity="0.07" />

      {/* Cola */}
      <path
        d="M110 132C134 134 144 118 138 102C134 92 122 90 118 98"
        stroke="#8B6B4F"
        strokeWidth="13"
        strokeLinecap="round"
      />
      <path
        d="M128 130L132 139M138 117L147 120M139 102L148 97"
        stroke="#5C432F"
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Cuerpo sentado */}
      <path
        d="M46 138C44 118 50 96 76 92C102 88 120 104 120 126C120 140 110 144 84 144C58 144 47 144 46 138Z"
        fill="#A68464"
      />
      {/* Pecho claro */}
      <path d="M66 96C64 114 68 130 80 140C92 130 98 114 96 96H66Z" fill="#EFE1CB" />
      {/* Rayas cuerpo */}
      <path
        d="M52 112L64 114M50 123L62 125M112 110L100 114M114 122L102 125"
        stroke="#5C432F"
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Patas delanteras */}
      <rect x="58" y="126" width="18" height="18" rx="9" fill="#EFE1CB" />
      {/* Patita derecha levantada sosteniendo el calendario */}
      <path
        d="M98 126C104 120 112 116 118 118C124 120 126 126 122 130L104 136Z"
        fill="#EFE1CB"
        stroke="#C8AD90"
        strokeWidth="1.5"
      />
      <path
        d="M63 140V144M71 140V144"
        stroke="#C8AD90"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Orejas */}
      <path
        d="M45 62L42 26L72 46Z"
        fill="#8B6B4F"
        stroke="#5C432F"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M113 62L118 26L88 46Z"
        fill="#8B6B4F"
        stroke="#5C432F"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M50 55L49 35L65 47Z" fill="#D9A49B" />
      <path d="M108 55L111 35L95 47Z" fill="#D9A49B" />

      {/* Cabeza */}
      <ellipse cx="80" cy="72" rx="41" ry="35" fill="#B08E6D" stroke="#5C432F" strokeWidth="2" />
      <path
        d="M62 56C66 46 94 46 98 56C98 72 94 94 80 98C66 94 62 72 62 56Z"
        fill="#C9A883"
        opacity="0.55"
      />
      <ellipse cx="80" cy="88" rx="19" ry="12" fill="#EFE1CB" />

      {/* Rayas frente */}
      <path
        d="M80 39V51M80 51L71 43M80 51L89 43M67 47L74 55M93 47L86 55"
        stroke="#5C432F"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Rayas mejillas */}
      <path
        d="M44 76L56 78M45 85L57 85M116 76L104 78M115 85L103 85"
        stroke="#5C432F"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Ojos mirando en diagonal hacia el horario */}
      <g className="cat-eye">
        <ellipse cx="65" cy="72" rx="8.5" ry="8" fill="#F2C94C" stroke="#3B2C22" strokeWidth="1.8" />
        <ellipse cx="67.5" cy="74.5" rx="2.5" ry="5.5" fill="#2B211A" />
        <circle cx="65.5" cy="72" r="1.8" fill="#FFFFFF" />
      </g>
      <g className="cat-eye">
        <ellipse cx="95" cy="72" rx="8.5" ry="8" fill="#F2C94C" stroke="#3B2C22" strokeWidth="1.8" />
        <ellipse cx="97.5" cy="74.5" rx="2.5" ry="5.5" fill="#2B211A" />
        <circle cx="95.5" cy="72" r="1.8" fill="#FFFFFF" />
      </g>

      {/* Gafas */}
      <g stroke="#5C432F" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="65" cy="72" r="11" fill="#FFFFFF" fillOpacity="0.18" />
        <circle cx="95" cy="72" r="11" fill="#FFFFFF" fillOpacity="0.18" />
        <path d="M76 71h8" />
        <path d="M54 72l-10 -2M106 72l10 -2" />
      </g>

      {/* Nariz y boca */}
      <path d="M75 84L85 84L80 90Z" fill="#D68D84" />
      <path
        d="M80 90V94M80 94C77 98 72 98 70 95M80 94C83 98 88 98 90 95"
        stroke="#5C432F"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Bigotes */}
      <path
        d="M58 88L32 84M58 92L33 94M102 88L128 84M102 92L127 94"
        stroke="#5C432F"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Mini calendario/horario sostenido en la patita */}
      <g transform="translate(104 88) rotate(-10 18 20)">
        <rect x="2" y="6" width="32" height="28" rx="4" fill="#FFFDF8" stroke="#5C432F" strokeWidth="2" />
        <rect x="2" y="6" width="32" height="9" rx="4" fill="#2A9D8F" />
        <rect x="2" y="12" width="32" height="3" fill="#2A9D8F" />
        <path d="M10 3v6M26 3v6" stroke="#5C432F" strokeWidth="2" strokeLinecap="round" />
        <path d="M8 20h4M16 20h4M24 20h2M8 26h4M16 26h4" stroke="#D4C4AE" strokeWidth="1.8" strokeLinecap="round" />
        <rect x="15" y="23.5" width="6" height="4.5" rx="1" fill="#F2C94C" opacity="0.8" />
      </g>

      {/* Dedos de la patita sobre el calendario */}
      <path
        d="M110 126c1.5 2 3.5 2 5 0M115 124c1.5 2 3.5 2 5 0M120 123c1.2 1.8 3 1.8 4.2 0"
        stroke="#C8AD90"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  )
}
