// Mockups SVG — interfaces réalistes (illustratives) pour chaque projet.

export function HeroMockup() {
  return (
    <>
      <div className="glow" aria-hidden="true" />
      <div className="mock">
        <div className="mock__browser">
          <div className="mock__bar"><i /><i /><i /><span className="u">oblik.studio</span></div>
          <svg viewBox="0 0 560 300" aria-hidden="true">
            <rect width="560" height="300" fill="#0E0E1C" />
            <rect x="0" y="0" width="120" height="300" fill="#12121F" />
            <rect x="20" y="26" width="60" height="9" rx="4" fill="#2A2A40" />
            <rect x="20" y="60" width="80" height="8" rx="4" fill="#7B61FF" />
            <rect x="20" y="82" width="64" height="8" rx="4" fill="#23233A" />
            <rect x="20" y="104" width="72" height="8" rx="4" fill="#23233A" />
            <rect x="20" y="126" width="56" height="8" rx="4" fill="#23233A" />
            <rect x="144" y="26" width="150" height="12" rx="6" fill="#33334D" />
            <rect x="470" y="22" width="70" height="22" rx="11" fill="#7B61FF" />
            <rect x="278" y="60" width="120" height="64" rx="10" fill="#141424" stroke="#23233A" />
            <rect x="412" y="60" width="128" height="64" rx="10" fill="#141424" stroke="#23233A" />
            <rect x="160" y="78" width="40" height="8" rx="4" fill="#2A2A40" />
            <rect x="160" y="96" width="64" height="14" rx="4" fill="#A992FF" />
            <rect x="294" y="78" width="40" height="8" rx="4" fill="#2A2A40" />
            <rect x="294" y="96" width="54" height="14" rx="4" fill="#33334D" />
            <rect x="428" y="78" width="40" height="8" rx="4" fill="#2A2A40" />
            <rect x="428" y="96" width="60" height="14" rx="4" fill="#33334D" />
            <rect x="144" y="140" width="396" height="134" rx="10" fill="#141424" stroke="#23233A" />
            <defs>
              <linearGradient id="ag" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#7B61FF" stopOpacity="0.5" />
                <stop offset="1" stopColor="#7B61FF" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M164 250 L214 222 L264 234 L314 196 L364 214 L414 172 L470 192 L520 160 L520 262 L164 262 Z" fill="url(#ag)" />
            <path d="M164 250 L214 222 L264 234 L314 196 L364 214 L414 172 L470 192 L520 160" fill="none" stroke="#A992FF" strokeWidth="2.5" />
          </svg>
        </div>

        <div className="mock__phone">
          <svg viewBox="0 0 120 230" aria-hidden="true">
            <rect width="120" height="230" rx="14" fill="#0E0E1C" />
            <rect x="14" y="16" width="92" height="40" rx="9" fill="#7B61FF" />
            <rect x="14" y="66" width="60" height="8" rx="4" fill="#23233A" />
            <rect x="14" y="82" width="44" height="8" rx="4" fill="#23233A" />
            <path d="M14 170 L36 150 L58 158 L80 132 L106 146" fill="none" stroke="#7CE7C4" strokeWidth="2.5" />
            <rect x="14" y="190" width="92" height="24" rx="8" fill="#16162A" />
          </svg>
        </div>

        <div className="chip chip--tr">
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z" /></svg>
          <div><b>Design sur-mesure</b><span>UI / UX premium</span></div>
        </div>
        <div className="chip chip--br">
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3" /><path d="M12 4v3M12 17v3M4 12h3M17 12h3" /></svg>
          <div><b>IA intégrée</b><span>automatisation</span></div>
        </div>
      </div>
    </>
  );
}

export function ProjectMockup({ id }) {
  switch (id) {
    /* ---------- Restaurant : site vitrine ---------- */
    case "bella-napoli":
      return (
        <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="400" height="250" fill="#15100C" />
          <rect width="400" height="24" fill="#1F1812" />
          <circle cx="16" cy="12" r="3" fill="#3a2e22" /><circle cx="28" cy="12" r="3" fill="#3a2e22" /><circle cx="40" cy="12" r="3" fill="#3a2e22" />
          <rect x="150" y="8" width="130" height="9" rx="4" fill="#2a201a" />
          <text x="20" y="48" fill="#E9C9A0" fontFamily="Georgia, serif" fontSize="14" fontStyle="italic">Bella Napoli</text>
          <rect x="300" y="40" width="20" height="6" rx="3" fill="#3a2e22" /><rect x="328" y="40" width="20" height="6" rx="3" fill="#3a2e22" /><rect x="356" y="40" width="26" height="6" rx="3" fill="#E0683C" />
          <rect x="214" y="66" width="166" height="118" rx="12" fill="#3A2218" />
          <circle cx="297" cy="125" r="44" fill="#C8512E" />
          <circle cx="280" cy="114" r="6" fill="#E5C07B" /><circle cx="313" cy="120" r="6" fill="#7FA86A" /><circle cx="300" cy="140" r="6" fill="#E5C07B" /><circle cx="284" cy="138" r="5" fill="#9E3B2A" />
          <text x="20" y="96" fill="#F2E6DA" fontFamily="Georgia, serif" fontSize="20">La vraie cuisine</text>
          <text x="20" y="122" fill="#F2E6DA" fontFamily="Georgia, serif" fontSize="20">italienne</text>
          <rect x="20" y="140" width="150" height="7" rx="3" fill="#5a4a3c" /><rect x="20" y="154" width="110" height="7" rx="3" fill="#5a4a3c" />
          <rect x="20" y="172" width="120" height="28" rx="14" fill="#E0683C" />
          <text x="44" y="190" fill="#fff" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="600">Réserver</text>
          <rect x="20" y="212" width="112" height="30" rx="8" fill="#1F1812" /><rect x="144" y="212" width="112" height="30" rx="8" fill="#1F1812" /><rect x="268" y="212" width="112" height="30" rx="8" fill="#1F1812" />
          <circle cx="38" cy="227" r="9" fill="#3A2218" /><circle cx="162" cy="227" r="9" fill="#3A2218" /><circle cx="286" cy="227" r="9" fill="#3A2218" />
          <rect x="54" y="223" width="50" height="6" rx="3" fill="#5a4a3c" /><rect x="178" y="223" width="50" height="6" rx="3" fill="#5a4a3c" /><rect x="302" y="223" width="50" height="6" rx="3" fill="#5a4a3c" />
        </svg>
      );

    /* ---------- App mobile sport ---------- */
    case "movefit":
      return (
        <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="400" height="250" fill="#0B0E0C" />
          <rect x="70" y="50" width="80" height="150" rx="16" fill="#10161180" stroke="#1c241c" opacity="0.6" />
          <rect x="250" y="50" width="80" height="150" rx="16" fill="#10161180" stroke="#1c241c" opacity="0.6" />
          <rect x="150" y="22" width="100" height="206" rx="20" fill="#101611" stroke="#243024" strokeWidth="2" />
          <rect x="164" y="38" width="50" height="8" rx="4" fill="#2b3a2b" />
          <circle cx="200" cy="96" r="28" fill="none" stroke="#1e281e" strokeWidth="6" />
          <path d="M200 68 a28 28 0 0 1 22 44" fill="none" stroke="#5BE6A0" strokeWidth="6" strokeLinecap="round" />
          <text x="200" y="101" fill="#fff" fontFamily="Inter, sans-serif" fontSize="14" fontWeight="700" textAnchor="middle">72%</text>
          <rect x="164" y="138" width="72" height="22" rx="7" fill="#141B14" /><circle cx="176" cy="149" r="6" fill="#5BE6A0" /><rect x="188" y="146" width="40" height="6" rx="3" fill="#2b3a2b" />
          <rect x="164" y="166" width="72" height="22" rx="7" fill="#141B14" /><circle cx="176" cy="177" r="6" fill="#7CE7C4" /><rect x="188" y="174" width="40" height="6" rx="3" fill="#2b3a2b" />
          <rect x="150" y="206" width="100" height="22" rx="0" fill="#0C110C" />
          <circle cx="172" cy="217" r="4" fill="#5BE6A0" /><circle cx="194" cy="217" r="4" fill="#2b3a2b" /><circle cx="216" cy="217" r="4" fill="#2b3a2b" /><circle cx="236" cy="217" r="4" fill="#2b3a2b" />
        </svg>
      );

    /* ---------- Dashboard IA ---------- */
    case "datapilot":
      return (
        <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="400" height="250" fill="#0B0B14" />
          <rect width="400" height="22" fill="#11111E" />
          <circle cx="14" cy="11" r="2.6" fill="#2a2a40" /><circle cx="24" cy="11" r="2.6" fill="#2a2a40" /><circle cx="34" cy="11" r="2.6" fill="#2a2a40" />
          <rect x="0" y="22" width="80" height="228" fill="#101020" />
          <circle cx="20" cy="42" r="6" fill="#7B61FF" /><rect x="32" y="39" width="34" height="7" rx="3" fill="#2A2A40" />
          <rect x="14" y="68" width="52" height="7" rx="3" fill="#7B61FF" /><rect x="14" y="86" width="44" height="7" rx="3" fill="#23233A" /><rect x="14" y="104" width="48" height="7" rx="3" fill="#23233A" /><rect x="14" y="122" width="40" height="7" rx="3" fill="#23233A" />
          <rect x="96" y="34" width="120" height="10" rx="5" fill="#2A2A3E" /><circle cx="384" cy="38" r="9" fill="#23233A" />
          <rect x="96" y="56" width="90" height="54" rx="9" fill="#13132300" stroke="#23233A" /><rect x="110" y="70" width="36" height="7" rx="3" fill="#2A2A40" /><rect x="110" y="86" width="50" height="14" rx="4" fill="#A992FF" />
          <rect x="196" y="56" width="90" height="54" rx="9" fill="#131323" stroke="#23233A" /><rect x="210" y="70" width="36" height="7" rx="3" fill="#2A2A40" /><rect x="210" y="86" width="44" height="14" rx="4" fill="#7CE7C4" />
          <rect x="296" y="56" width="90" height="54" rx="9" fill="#131323" stroke="#23233A" /><rect x="310" y="70" width="36" height="7" rx="3" fill="#2A2A40" /><rect x="310" y="86" width="40" height="14" rx="4" fill="#33334D" />
          <rect x="96" y="122" width="290" height="112" rx="10" fill="#131322" stroke="#23233A" />
          <defs><linearGradient id="pg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7B61FF" stopOpacity="0.45" /><stop offset="1" stopColor="#7B61FF" stopOpacity="0" /></linearGradient></defs>
          <path d="M116 206 L156 184 L196 196 L236 162 L276 178 L316 144 L366 166 L366 220 L116 220 Z" fill="url(#pg)" />
          <path d="M116 206 L156 184 L196 196 L236 162 L276 178 L316 144 L366 166" fill="none" stroke="#A992FF" strokeWidth="2.5" />
        </svg>
      );

    /* ---------- Agence immobilière : site web ---------- */
    case "nova-immo":
      return (
        <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="400" height="250" fill="#EEF0F4" />
          <rect width="400" height="22" fill="#E1E4EA" />
          <circle cx="14" cy="11" r="2.6" fill="#C2C7D0" /><circle cx="24" cy="11" r="2.6" fill="#C2C7D0" /><circle cx="34" cy="11" r="2.6" fill="#C2C7D0" />
          <rect x="0" y="22" width="400" height="36" fill="#FFFFFF" />
          <text x="18" y="45" fill="#16161F" fontFamily="Inter, sans-serif" fontSize="14" fontWeight="800">NOVA</text>
          <rect x="150" y="33" width="150" height="16" rx="8" fill="#F0F1F4" stroke="#E1E4EA" />
          <rect x="320" y="31" width="62" height="20" rx="10" fill="#6244F5" />
          <rect x="18" y="70" width="114" height="160" rx="10" fill="#fff" stroke="#E1E4EA" />
          <rect x="143" y="70" width="114" height="160" rx="10" fill="#fff" stroke="#E1E4EA" />
          <rect x="268" y="70" width="114" height="160" rx="10" fill="#fff" stroke="#E1E4EA" />
          <rect x="18" y="70" width="114" height="84" rx="10" fill="#C3CAD6" /><rect x="143" y="70" width="114" height="84" rx="10" fill="#AEB9C9" /><rect x="268" y="70" width="114" height="84" rx="10" fill="#C3CAD6" />
          <rect x="32" y="166" width="60" height="11" rx="4" fill="#6244F5" /><rect x="157" y="166" width="60" height="11" rx="4" fill="#6244F5" /><rect x="282" y="166" width="60" height="11" rx="4" fill="#6244F5" />
          <rect x="32" y="186" width="86" height="7" rx="3" fill="#D7DBE2" /><rect x="157" y="186" width="86" height="7" rx="3" fill="#D7DBE2" /><rect x="282" y="186" width="86" height="7" rx="3" fill="#D7DBE2" />
          <rect x="32" y="200" width="70" height="7" rx="3" fill="#D7DBE2" /><rect x="157" y="200" width="70" height="7" rx="3" fill="#D7DBE2" /><rect x="282" y="200" width="70" height="7" rx="3" fill="#D7DBE2" />
        </svg>
      );

    /* ---------- Branding / identité ---------- */
    case "atelier-lumen":
      return (
        <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="400" height="250" fill="#ECE9E2" />
          <rect x="24" y="34" width="150" height="182" rx="14" fill="#fff" />
          <path d="M76 150 L122 86" stroke="#16161F" strokeWidth="9" strokeLinecap="round" />
          <circle cx="76" cy="150" r="11" fill="#16161F" /><circle cx="122" cy="86" r="11" fill="#6244F5" />
          <text x="99" y="190" fill="#16161F" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="700" letterSpacing="2" textAnchor="middle">LUMEN</text>
          <text x="200" y="58" fill="#16161F" fontFamily="Inter, sans-serif" fontSize="12" fontWeight="700" letterSpacing="3">ATELIER LUMEN</text>
          <rect x="200" y="70" width="150" height="2" fill="#16161F" />
          <rect x="200" y="92" width="30" height="30" rx="6" fill="#16161F" /><rect x="238" y="92" width="30" height="30" rx="6" fill="#6244F5" /><rect x="276" y="92" width="30" height="30" rx="6" fill="#A992FF" /><rect x="314" y="92" width="30" height="30" rx="6" fill="#E0C8A0" />
          <text x="200" y="206" fill="#16161F" fontFamily="Georgia, serif" fontSize="64">Aa</text>
          <rect x="300" y="170" width="60" height="8" rx="4" fill="#C9C5BC" /><rect x="300" y="186" width="44" height="8" rx="4" fill="#C9C5BC" />
        </svg>
      );

    /* ---------- Assistant IA / chatbot ---------- */
    case "cumulo":
      return (
        <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="400" height="250" fill="#0C0C16" />
          <rect x="40" y="22" width="320" height="206" rx="16" fill="#11111E" stroke="#23233A" />
          <circle cx="66" cy="48" r="11" fill="#7B61FF" /><path d="M61 48h10M66 43v10" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
          <text x="86" y="46" fill="#fff" fontFamily="Inter, sans-serif" fontSize="12" fontWeight="600">Cumulo</text>
          <circle cx="86" cy="56" r="3" fill="#5BE6A0" /><rect x="94" y="53" width="40" height="6" rx="3" fill="#2A2A40" />
          <rect x="40" y="70" width="280" height="1" fill="#23233A" />
          <rect x="62" y="88" width="170" height="34" rx="12" fill="#1A1A2C" /><rect x="78" y="100" width="120" height="7" rx="3" fill="#3a3a52" /><rect x="78" y="111" width="80" height="6" rx="3" fill="#2f2f46" />
          <rect x="170" y="132" width="170" height="34" rx="12" fill="#6244F5" /><rect x="186" y="144" width="120" height="7" rx="3" fill="#D9CEFF" /><rect x="186" y="155" width="86" height="6" rx="3" fill="#B9AEFF" />
          <rect x="62" y="174" width="96" height="24" rx="12" fill="#1A1A2C" />
          <circle cx="80" cy="186" r="3" fill="#7B61FF" /><circle cx="92" cy="186" r="3" fill="#5B5B7A" /><circle cx="104" cy="186" r="3" fill="#3a3a52" />
          <rect x="62" y="204" width="278" height="20" rx="10" fill="#0E0E18" stroke="#23233A" />
          <rect x="76" y="211" width="130" height="6" rx="3" fill="#3a3a52" />
          <circle cx="326" cy="214" r="11" fill="#7B61FF" /><path d="M321 214h9M327 210l4 4-4 4" stroke="#fff" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    default:
      return <svg viewBox="0 0 400 250" aria-hidden="true"><rect width="400" height="250" fill="#0E0E1C" /></svg>;
  }
}

export function ServiceMockup({ id }) {
  switch (id) {
    case "web":
      return (
        <svg viewBox="0 0 360 280" aria-hidden="true">
          <rect x="20" y="24" width="320" height="232" rx="14" fill="#101020" stroke="#23233A" />
          <rect x="20" y="24" width="320" height="34" rx="14" fill="#15131F" />
          <circle cx="42" cy="41" r="4" fill="#2A2A40" /><circle cx="56" cy="41" r="4" fill="#2A2A40" /><circle cx="70" cy="41" r="4" fill="#2A2A40" />
          <rect x="44" y="86" width="150" height="16" rx="6" fill="#33334D" />
          <rect x="44" y="110" width="110" height="16" rx="6" fill="#7B61FF" />
          <rect x="44" y="146" width="120" height="34" rx="17" fill="#7B61FF" />
          <rect x="232" y="86" width="84" height="94" rx="10" fill="#16162A" />
          <circle cx="274" cy="120" r="18" fill="#A992FF" />
          <rect x="44" y="206" width="272" height="8" rx="4" fill="#23233A" /><rect x="44" y="222" width="220" height="8" rx="4" fill="#23233A" />
        </svg>
      );
    case "mobile":
      return (
        <svg viewBox="0 0 360 280" aria-hidden="true">
          <rect x="138" y="20" width="110" height="240" rx="20" fill="#101020" stroke="#23233A" strokeWidth="2" />
          <rect x="150" y="40" width="86" height="56" rx="10" fill="#7B61FF" />
          <rect x="150" y="106" width="86" height="10" rx="5" fill="#23233A" /><rect x="150" y="122" width="60" height="10" rx="5" fill="#23233A" />
          <rect x="150" y="150" width="86" height="34" rx="10" fill="#16162A" /><circle cx="166" cy="167" r="8" fill="#A992FF" />
          <rect x="182" y="161" width="44" height="6" rx="3" fill="#33334D" /><rect x="182" y="172" width="30" height="6" rx="3" fill="#23233A" />
          <rect x="150" y="192" width="86" height="34" rx="10" fill="#16162A" /><circle cx="166" cy="209" r="8" fill="#7CE7C4" />
          <rect x="182" y="203" width="44" height="6" rx="3" fill="#33334D" /><rect x="182" y="214" width="30" height="6" rx="3" fill="#23233A" />
        </svg>
      );
    case "ia":
      return (
        <svg viewBox="0 0 360 280" aria-hidden="true">
          <circle cx="180" cy="140" r="34" fill="#1A1730" /><circle cx="180" cy="140" r="12" fill="#7B61FF" />
          <g stroke="#2A2A40" strokeWidth="2">
            <path d="M180 106 L110 60" /><path d="M180 106 L250 60" /><path d="M146 140 L60 140" /><path d="M214 140 L300 140" /><path d="M180 174 L120 224" /><path d="M180 174 L240 224" />
          </g>
          <circle cx="110" cy="60" r="14" fill="#A992FF" /><circle cx="250" cy="60" r="14" fill="#7B61FF" /><circle cx="60" cy="140" r="14" fill="#7B61FF" /><circle cx="300" cy="140" r="14" fill="#A992FF" /><circle cx="120" cy="224" r="14" fill="#A992FF" /><circle cx="240" cy="224" r="14" fill="#7B61FF" />
        </svg>
      );
    case "branding":
      return (
        <svg viewBox="0 0 360 280" aria-hidden="true">
          <rect x="40" y="50" width="130" height="130" rx="14" fill="#15131F" stroke="#23233A" />
          <path d="M78 150 L120 92" stroke="#A992FF" strokeWidth="7" strokeLinecap="round" /><circle cx="78" cy="150" r="9" fill="#fff" /><circle cx="120" cy="92" r="9" fill="#7B61FF" />
          <rect x="40" y="196" width="60" height="14" rx="7" fill="#7B61FF" /><rect x="110" y="196" width="60" height="14" rx="7" fill="#A992FF" />
          <rect x="200" y="50" width="120" height="20" rx="6" fill="#33334D" /><rect x="200" y="82" width="90" height="12" rx="6" fill="#23233A" />
          <rect x="200" y="120" width="36" height="36" rx="8" fill="#7B61FF" /><rect x="244" y="120" width="36" height="36" rx="8" fill="#A992FF" /><rect x="288" y="120" width="32" height="36" rx="8" fill="#7CE7C4" />
          <rect x="200" y="172" width="120" height="9" rx="4" fill="#23233A" /><rect x="200" y="188" width="100" height="9" rx="4" fill="#23233A" />
        </svg>
      );
    default:
      return null;
  }
}
