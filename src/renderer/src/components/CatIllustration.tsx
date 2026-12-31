interface CatIllustrationProps {
  size?: number
}

export default function CatIllustration({ size = 116 }: CatIllustrationProps): React.JSX.Element {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 160 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Gato común europeo atigrado"
    >
      {/* Cola atigrada */}
      <path
        d="M112 128C136 128 145 112 139 95C135 84 123 82 119 90"
        stroke="#8B6B4F"
        strokeWidth="14"
        strokeLinecap="round"
      />
      <path
        d="M128 126L131 136M138 113L148 116M140 97L149 92"
        stroke="#5C432F"
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {/* Cuerpo */}
      <path
        d="M44 136C44 112 56 94 80 94C104 94 116 112 116 136C116 141 112 144 107 144H53C48 144 44 141 44 136Z"
        fill="#A68464"
      />
      {/* Pecho claro */}
      <path d="M67 100C67 118 72 130 80 136C88 130 93 118 93 100H67Z" fill="#EFE1CB" />
      {/* Rayas del cuerpo */}
      <path
        d="M49 111L60 114M47 122L58 124M111 111L100 114M113 122L102 124"
        stroke="#5C432F"
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {/* Patas delanteras */}
      <rect x="56" y="126" width="20" height="18" rx="9" fill="#EFE1CB" />
      <rect x="84" y="126" width="20" height="18" rx="9" fill="#EFE1CB" />
      <path
        d="M62 140V144M70 140V144M90 140V144M98 140V144"
        stroke="#C8AD90"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Orejas */}
      <path
        d="M43 62L42 27L70 46Z"
        fill="#8B6B4F"
        stroke="#5C432F"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M117 62L118 27L90 46Z"
        fill="#8B6B4F"
        stroke="#5C432F"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M49 55L48 36L63 47Z" fill="#D9A49B" />
      <path d="M111 55L112 36L97 47Z" fill="#D9A49B" />

      {/* Cabeza (pelaje corto y redondeado) */}
      <ellipse cx="80" cy="72" rx="42" ry="36" fill="#B08E6D" stroke="#5C432F" strokeWidth="2" />
      {/* Frente y hocico claros */}
      <path
        d="M62 56C66 46 94 46 98 56C98 72 94 94 80 98C66 94 62 72 62 56Z"
        fill="#C9A883"
        opacity="0.55"
      />
      <ellipse cx="80" cy="88" rx="20" ry="13" fill="#EFE1CB" />

      {/* Rayas atigradas de la frente (la "M" del europeo) */}
      <path
        d="M80 39V51M80 51L70 43M80 51L90 43M66 47L73 55M94 47L87 55"
        stroke="#5C432F"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Rayas de las mejillas */}
      <path
        d="M43 76L56 78M44 85L57 85M117 76L104 78M116 85L103 85"
        stroke="#5C432F"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Ojos amarillos */}
      <g className="cat-eye">
        <ellipse cx="64" cy="72" rx="9" ry="8" fill="#F2C94C" stroke="#3B2C22" strokeWidth="1.8" />
        <ellipse cx="64" cy="72" rx="2.6" ry="6" fill="#2B211A" />
        <circle cx="61.5" cy="69" r="2" fill="#FFFFFF" />
      </g>
      <g className="cat-eye">
        <ellipse cx="96" cy="72" rx="9" ry="8" fill="#F2C94C" stroke="#3B2C22" strokeWidth="1.8" />
        <ellipse cx="96" cy="72" rx="2.6" ry="6" fill="#2B211A" />
        <circle cx="93.5" cy="69" r="2" fill="#FFFFFF" />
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
        d="M57 88L30 84M57 92L31 94M103 88L130 84M103 92L129 94"
        stroke="#5C432F"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}
