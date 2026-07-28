// One unique room per category. Each is its own full-bleed SVG with
// thematic furniture and idle accents. CategoryRoomBg(categoryId) picks
// the right one; falls back to IDs if the id is unknown.

// --- Shared bits used by several rooms ---
const Floor = ({ y = 540, top = "#8B6F4E", bot = "#5A4530" }) => (
  <>
    <defs>
      <linearGradient id={`floor-${y}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={top} />
        <stop offset="100%" stopColor={bot} />
      </linearGradient>
    </defs>
    <rect x="0" y={y} width="1200" height={800 - y} fill={`url(#floor-${y})`} />
    <g stroke="rgba(58, 40, 32, 0.22)" strokeWidth="1.5">
      <line x1="0" y1={y + 40} x2="1200" y2={y + 40} />
      <line x1="0" y1={y + 100} x2="1200" y2={y + 100} />
      <line x1="0" y1={y + 180} x2="1200" y2={y + 180} />
    </g>
  </>
);

const HomeDoor = ({ x = 1060 }) => (
  <g>
    <rect x={x} y="200" width="100" height="340" rx="6" fill="#3A2820" stroke="#1A0F08" strokeWidth="3" />
    <rect x={x + 8} y="208" width="84" height="324" rx="4" fill="#7A5A40" />
    <circle cx={x + 18} cy="380" r="3.5" fill="#D4A857" />
    <rect x={x + 5} y="172" width="90" height="22" rx="11" fill="#FBF6EC" stroke="#5A4530" strokeWidth="2" />
    <text x={x + 50} y="187" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="13" fill="#5A4530">↩ home</text>
  </g>
);

const Vignette = () => (
  <>
    <radialGradient id="g-vignette" cx="50%" cy="50%" r="70%">
      <stop offset="60%" stopColor="rgba(58, 40, 32, 0)" />
      <stop offset="100%" stopColor="rgba(58, 40, 32, 0.4)" />
    </radialGradient>
    <rect x="0" y="0" width="1200" height="800" fill="url(#g-vignette)" pointerEvents="none" />
  </>
);

const SvgRoom = ({ children }) => (
  <svg
    viewBox="0 0 1200 800"
    preserveAspectRatio="xMidYMid slice"
    className="absolute inset-0 w-full h-full"
    style={{ pointerEvents: "none" }}
  >
    {children}
  </svg>
);

// ============== 1. IDs — government records counter ==============
export function IdsRoomBg() {
  return (
    <SvgRoom>
      {/* Wall */}
      <rect x="0" y="0" width="1200" height="540" fill="#E8C9A5" />
      <rect x="0" y="0" width="1200" height="540" fill="rgba(197, 112, 93, 0.05)" />
      <Floor top="#8B6F4E" bot="#5A4530" />

      {/* "Records" sign banner */}
      <rect x="430" y="40" width="340" height="60" rx="8" fill="#C5705D" stroke="#3A2820" strokeWidth="3" />
      <text x="600" y="80" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="28" fontWeight="700" fill="#FBF6EC">OFFICIAL RECORDS</text>

      {/* Corkboard with passports pinned */}
      <rect x="180" y="140" width="320" height="220" rx="6" fill="#A47B5A" stroke="#3A2820" strokeWidth="4" />
      <rect x="190" y="150" width="300" height="200" rx="3" fill="#C49870" />
      {/* Pinned passports */}
      {[[210, 170], [350, 175], [220, 260], [370, 250]].map(([x, y], i) => (
        <g key={i} transform={`rotate(${(i % 2 === 0 ? -4 : 6)} ${x + 35} ${y + 50})`}>
          <rect x={x} y={y} width="70" height="100" rx="4" fill="#3D5A6E" stroke="#1F2E3A" strokeWidth="1.5" />
          <rect x={x + 8} y={y + 10} width="54" height="20" fill="#D4A857" />
          <text x={x + 35} y={y + 24} textAnchor="middle" fontFamily="DM Sans" fontSize="9" fontWeight="700" fill="#3A2820">PASSPORT</text>
          <circle cx={x + 35} cy={y + 60} r="15" fill="#E8C9A5" stroke="#1F2E3A" strokeWidth="1" />
          <circle cx={x + 35} cy={y + 56} r="6" fill="#3A2820" />
          <path d={`M ${x + 24} ${y + 78} Q ${x + 35} ${y + 70} ${x + 46} ${y + 78}`} fill="#3A2820" />
          {/* Pin */}
          <circle cx={x + 35} cy={y + 4} r="4" fill="#C5705D" stroke="#3A2820" strokeWidth="1" />
        </g>
      ))}

      {/* Hanging ID badges on hooks (right wall area) */}
      <line x1="640" y1="140" x2="940" y2="140" stroke="#3A2820" strokeWidth="3" />
      {[660, 720, 780, 840, 900].map((x, i) => (
        <g key={x}>
          {/* Hook */}
          <path d={`M ${x} 140 L ${x} 150 Q ${x - 3} 155 ${x} 158`} stroke="#3A2820" strokeWidth="2" fill="none" />
          {/* Lanyard */}
          <path d={`M ${x - 12} 160 L ${x - 8} 200 L ${x + 8} 200 L ${x + 12} 160 Z`} fill={["#C5705D", "#6B8E5A", "#D4A857", "#8FB8C9", "#A78BCC"][i]} stroke="#3A2820" strokeWidth="1.5" />
          {/* Badge */}
          <rect x={x - 28} y="200" width="56" height="74" rx="4" fill="#FBF6EC" stroke="#3A2820" strokeWidth="2" />
          {/* Photo box */}
          <rect x={x - 22} y="208" width="44" height="32" rx="2" fill="#E8A872" />
          <circle cx={x} cy="222" r="6" fill="#3A2820" opacity="0.4" />
          <path d={`M ${x - 12} 240 Q ${x} 232 ${x + 12} 240`} fill="#3A2820" opacity="0.4" />
          <line x1={x - 18} y1="252" x2={x + 18} y2="252" stroke="#3A2820" strokeWidth="1" opacity="0.6" />
          <line x1={x - 18} y1="260" x2={x + 12} y2="260" stroke="#3A2820" strokeWidth="1" opacity="0.6" />
        </g>
      ))}

      {/* Counter at floor level */}
      <rect x="0" y="500" width="1200" height="40" fill="#A47B5A" stroke="#5A4530" strokeWidth="2" />
      <rect x="0" y="540" width="1200" height="14" fill="#5A4530" />

      {/* Passport stamp + ink pad on counter (left) */}
      <g>
        <rect x="140" y="460" width="44" height="36" rx="3" fill="#3A2820" stroke="#1A0F08" strokeWidth="1.5" />
        <rect x="148" y="450" width="28" height="12" rx="2" fill="#7A5A40" />
        <rect x="156" y="436" width="12" height="16" fill="#5A4530" />
        {/* Ink pad */}
        <rect x="210" y="478" width="58" height="20" rx="3" fill="#C5705D" stroke="#5A2810" strokeWidth="1.5" />
        <rect x="216" y="482" width="46" height="12" rx="1.5" fill="#7A1A0A" />
      </g>

      {/* Filing tray with passports stacked (right) */}
      <g>
        <rect x="860" y="470" width="170" height="30" rx="3" fill="#7A5A40" stroke="#3A2820" strokeWidth="2" />
        <rect x="868" y="446" width="154" height="26" rx="2" fill="#3D5A6E" />
        <rect x="868" y="448" width="154" height="3" fill="#1F2E3A" />
        <rect x="876" y="426" width="138" height="22" rx="2" fill="#6B8E5A" />
        <rect x="876" y="428" width="138" height="3" fill="#3A5028" />
      </g>

      <HomeDoor x={1060} />
      <Vignette />
    </SvgRoom>
  );
}

// ============== 2. Insurance — agent's office ==============
export function InsuranceRoomBg() {
  return (
    <SvgRoom>
      <rect x="0" y="0" width="1200" height="540" fill="#D6E3CC" />
      <Floor top="#8B6F4E" bot="#5A4530" />

      {/* Wall paneling */}
      <g stroke="rgba(58, 40, 32, 0.15)" strokeWidth="1.5">
        {[200, 400, 800, 1000].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="540" />
        ))}
      </g>

      {/* Banner */}
      <rect x="420" y="40" width="360" height="56" rx="8" fill="#6B8E5A" stroke="#3A5028" strokeWidth="3" />
      <text x="600" y="78" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="24" fontWeight="700" fill="#FBF6EC">PROTECT WHAT MATTERS</text>

      {/* Family silhouette art piece on the wall */}
      <g>
        <rect x="120" y="130" width="180" height="220" rx="4" fill="#7A5A40" stroke="#3A2820" strokeWidth="3" />
        <rect x="128" y="138" width="164" height="204" fill="#FBF6EC" />
        {/* Umbrella icon */}
        <path d="M 165 200 Q 210 160 255 200 L 210 200 Z" fill="#6B8E5A" stroke="#3A5028" strokeWidth="2.5" />
        <line x1="210" y1="200" x2="210" y2="280" stroke="#3A2820" strokeWidth="3" />
        <path d="M 210 280 Q 215 285 215 290" stroke="#3A2820" strokeWidth="3" fill="none" />
        {/* Family silhouettes underneath */}
        <circle cx="180" cy="312" r="8" fill="#3A2820" />
        <rect x="174" y="320" width="12" height="20" fill="#3A2820" />
        <circle cx="210" cy="308" r="10" fill="#3A2820" />
        <rect x="202" y="318" width="16" height="22" fill="#3A2820" />
        <circle cx="240" cy="316" r="7" fill="#3A2820" />
        <rect x="235" y="323" width="10" height="17" fill="#3A2820" />
      </g>

      {/* Filing cabinets row (back) */}
      {[380, 520, 660, 800].map((x, i) => (
        <g key={x}>
          <rect x={x} y="160" width="120" height="280" rx="3" fill="#8B6F4E" stroke="#3A2820" strokeWidth="3" />
          {/* Drawers */}
          {[0, 1, 2, 3].map((d) => (
            <g key={d}>
              <rect x={x + 6} y={172 + d * 65} width="108" height="58" rx="2" fill="#A47B5A" stroke="#3A2820" strokeWidth="1.5" />
              <rect x={x + 50} y={194 + d * 65} width="20" height="6" rx="2" fill="#D4A857" stroke="#5A4530" strokeWidth="0.8" />
              <rect x={x + 14} y={178 + d * 65} width="20" height="12" rx="1" fill="#FBF6EC" stroke="#7A6450" strokeWidth="0.6" />
              <text x={x + 24} y={186 + d * 65} textAnchor="middle" fontFamily="Caveat, cursive" fontSize="8" fill="#5A4530">
                {["A-E", "F-J", "K-O", "P-Z"][d]}
              </text>
            </g>
          ))}
        </g>
      ))}

      {/* Umbrella stand in foreground left */}
      <g>
        <ellipse cx="60" cy="540" rx="30" ry="8" fill="#3A2820" opacity="0.4" />
        <rect x="36" y="440" width="48" height="100" rx="4" fill="#7A5A40" stroke="#3A2820" strokeWidth="2.5" />
        {/* Umbrella tips */}
        <line x1="50" y1="440" x2="46" y2="370" stroke="#3A2820" strokeWidth="2.5" />
        <line x1="66" y1="440" x2="70" y2="365" stroke="#3A2820" strokeWidth="2.5" />
        <path d="M 26 365 Q 50 340 76 365 Q 76 360 70 358 Q 50 330 30 358 Q 26 360 26 365 Z" fill="#C5705D" stroke="#3A2820" strokeWidth="2" />
        <path d="M 16 410 Q 50 390 86 410 Q 86 405 80 403 Q 50 380 22 403 Q 16 405 16 410 Z" fill="#6B8E5A" stroke="#3A2820" strokeWidth="2" />
      </g>

      <HomeDoor x={1060} />
      <Vignette />
    </SvgRoom>
  );
}

// ============== 3. Housing — architect's study ==============
export function HousingRoomBg() {
  return (
    <SvgRoom>
      <rect x="0" y="0" width="1200" height="540" fill="#F5EBC8" />
      <Floor top="#8B6F4E" bot="#5A4530" />

      {/* "HOUSING" sign */}
      <rect x="420" y="40" width="360" height="56" rx="8" fill="#D4A857" stroke="#5A4530" strokeWidth="3" />
      <text x="600" y="78" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="26" fontWeight="700" fill="#3A2820">THE PROPERTY DESK</text>

      {/* Drafting table — blueprints on top */}
      <g>
        {/* Surface (tilted) */}
        <path d="M 200 350 L 700 280 L 700 360 L 200 430 Z" fill="#FBF6EC" stroke="#3A2820" strokeWidth="3" />
        {/* Blueprint grid */}
        <g stroke="rgba(45, 90, 130, 0.65)" strokeWidth="0.6">
          {Array.from({ length: 18 }).map((_, i) => (
            <line key={`h-${i}`} x1={200 + i * 28} y1="350" x2={200 + i * 28} y2="430" />
          ))}
        </g>
        {/* House floor plan */}
        <g fill="none" stroke="#2D5A82" strokeWidth="2.5">
          <rect x="250" y="320" width="200" height="80" />
          <line x1="350" y1="320" x2="350" y2="400" />
          <line x1="250" y1="360" x2="350" y2="360" />
          <line x1="350" y1="380" x2="450" y2="380" />
          {/* Door arcs */}
          <path d="M 280 360 A 18 18 0 0 1 298 378" />
          <path d="M 400 380 A 16 16 0 0 1 416 396" />
        </g>
        {/* Legs */}
        <rect x="220" y="430" width="14" height="120" fill="#7A5A40" stroke="#3A2820" strokeWidth="2" />
        <rect x="660" y="360" width="14" height="190" fill="#7A5A40" stroke="#3A2820" strokeWidth="2" />
        {/* Ruler on top */}
        <rect x="240" y="290" width="240" height="10" fill="#D4A857" stroke="#3A2820" strokeWidth="1.5" transform="rotate(-8 360 295)" />
      </g>

      {/* Key rack on the right wall */}
      <g>
        <rect x="800" y="160" width="280" height="22" fill="#7A5A40" stroke="#3A2820" strokeWidth="2.5" />
        {/* Hooks */}
        {[820, 870, 920, 970, 1020, 1060].map((x, i) => (
          <g key={x}>
            <path d={`M ${x} 182 L ${x} 195 Q ${x - 4} 200 ${x} 204`} stroke="#3A2820" strokeWidth="2.5" fill="none" />
            {/* Key */}
            <g transform={`rotate(${(i % 2 === 0 ? 8 : -6)} ${x} 230)`}>
              <circle cx={x} cy="220" r="11" fill="none" stroke={["#D4A857", "#C5705D", "#6B8E5A", "#8FB8C9", "#7A5A40", "#A78BCC"][i]} strokeWidth="4" />
              <rect x={x - 2} y="231" width="4" height="32" fill={["#D4A857", "#C5705D", "#6B8E5A", "#8FB8C9", "#7A5A40", "#A78BCC"][i]} />
              <rect x={x - 6} y="254" width="4" height="6" fill={["#D4A857", "#C5705D", "#6B8E5A", "#8FB8C9", "#7A5A40", "#A78BCC"][i]} />
              <rect x={x - 6} y="262" width="6" height="3" fill={["#D4A857", "#C5705D", "#6B8E5A", "#8FB8C9", "#7A5A40", "#A78BCC"][i]} />
              {/* Tag */}
              <rect x={x + 12} y="245" width="26" height="14" rx="2" fill="#FBF6EC" stroke="#5A4530" strokeWidth="1" />
              <text x={x + 25} y="255" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="9" fill="#5A4530">
                {["42", "barn", "shed", "BSMT", "spare", "lake"][i]}
              </text>
            </g>
          </g>
        ))}
      </g>

      {/* Model house on a shelf */}
      <g>
        <rect x="820" y="400" width="180" height="14" fill="#7A5A40" stroke="#3A2820" strokeWidth="2.5" />
        {/* House model */}
        <rect x="860" y="356" width="100" height="44" fill="#FBF6EC" stroke="#5A4530" strokeWidth="2" />
        <path d="M 860 356 L 910 318 L 960 356 Z" fill="#C5705D" stroke="#5A4530" strokeWidth="2" />
        <rect x="900" y="370" width="20" height="30" fill="#7A5A40" stroke="#5A4530" strokeWidth="1.5" />
        <rect x="870" y="368" width="14" height="14" fill="#8FB8C9" stroke="#5A4530" strokeWidth="1" />
        <rect x="940" y="368" width="14" height="14" fill="#8FB8C9" stroke="#5A4530" strokeWidth="1" />
        {/* Chimney */}
        <rect x="930" y="324" width="10" height="22" fill="#7A5A40" stroke="#5A4530" strokeWidth="1.5" />
      </g>

      <HomeDoor x={1060} />
      <Vignette />
    </SvgRoom>
  );
}

// ============== 4. Utilities — mechanical / utility room ==============
export function UtilitiesRoomBg() {
  return (
    <SvgRoom>
      {/* Concrete-ish wall */}
      <rect x="0" y="0" width="1200" height="560" fill="#B5C0C5" />
      <g stroke="rgba(58, 49, 40, 0.18)" strokeWidth="1.5">
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={`v-${i}`} x1={100 + i * 100} y1="0" x2={100 + i * 100} y2="560" />
        ))}
        {Array.from({ length: 6 }).map((_, i) => (
          <line key={`h-${i}`} x1="0" y1={100 + i * 80} x2="1200" y2={100 + i * 80} />
        ))}
      </g>
      <Floor top="#7A6450" bot="#5A4530" />

      {/* "UTILITIES" sign */}
      <rect x="430" y="40" width="340" height="50" rx="6" fill="#3D5A6E" stroke="#1F2E3A" strokeWidth="3" />
      <text x="600" y="74" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="22" fontWeight="700" fill="#F5D78A">⚡ UTILITIES</text>

      {/* Electrical breaker panel */}
      <g>
        <rect x="180" y="150" width="160" height="240" rx="4" fill="#3A3530" stroke="#1A1410" strokeWidth="3" />
        <rect x="190" y="160" width="140" height="220" fill="#5A5550" />
        {/* Breakers */}
        {Array.from({ length: 14 }).map((_, i) => {
          const col = i % 2;
          const row = Math.floor(i / 2);
          const on = i % 3 !== 0;
          return (
            <g key={i}>
              <rect x={196 + col * 68} y={172 + row * 28} width="60" height="24" rx="2" fill="#7A6450" stroke="#1A1410" strokeWidth="1" />
              <rect x={208 + col * 68} y={177 + row * 28} width="14" height="14" rx="1.5" fill={on ? "#6B8E5A" : "#C5705D"} stroke="#1A1410" strokeWidth="1" />
              <text x={234 + col * 68} y={189 + row * 28} fontFamily="DM Sans" fontSize="8" fill="#FBF6EC">{["Kit", "LR", "BR1", "BR2", "BA", "OUT", "HVAC"][row]}</text>
            </g>
          );
        })}
        {/* Door hinge */}
        <circle cx="180" cy="180" r="3" fill="#1A1410" />
        <circle cx="180" cy="360" r="3" fill="#1A1410" />
      </g>

      {/* Tankless water heater (right) */}
      <g>
        <rect x="780" y="160" width="120" height="240" rx="6" fill="#FBF6EC" stroke="#3A2820" strokeWidth="3" />
        <rect x="790" y="170" width="100" height="40" rx="2" fill="#3D5A6E" />
        <text x="840" y="195" textAnchor="middle" fontFamily="DM Sans" fontSize="12" fontWeight="700" fill="#F5D78A">120°F</text>
        {/* Body label */}
        <rect x="804" y="240" width="72" height="20" rx="2" fill="#C5705D" />
        <text x="840" y="254" textAnchor="middle" fontFamily="DM Sans" fontSize="10" fontWeight="700" fill="#FBF6EC">HOT WATER</text>
        {/* Dial */}
        <circle cx="840" cy="320" r="22" fill="#7A6450" stroke="#3A2820" strokeWidth="2" />
        <circle cx="840" cy="320" r="16" fill="#5A4530" />
        <line x1="840" y1="306" x2="840" y2="320" stroke="#D4A857" strokeWidth="2.5" />
        {/* Pipes */}
        <rect x="800" y="120" width="10" height="50" fill="#7A6450" />
        <rect x="870" y="120" width="10" height="50" fill="#3D5A6E" />
      </g>

      {/* Pipes running across */}
      <g stroke="#7A6450" strokeWidth="14" fill="none" strokeLinecap="round">
        <path d="M 410 120 L 760 120" />
      </g>
      <g stroke="#3D5A6E" strokeWidth="10" fill="none" strokeLinecap="round">
        <path d="M 410 145 L 760 145" />
      </g>

      {/* Smart meter on the wall (middle) */}
      <g>
        <rect x="500" y="240" width="120" height="110" rx="6" fill="#FBF6EC" stroke="#3A2820" strokeWidth="3" />
        <rect x="510" y="252" width="100" height="40" rx="2" fill="#3A3530" />
        <text x="560" y="278" textAnchor="middle" fontFamily="DM Sans" fontSize="14" fontWeight="700" fill="#6B8E5A">2,148</text>
        <text x="560" y="294" textAnchor="middle" fontFamily="DM Sans" fontSize="7" fill="#9CB89A">kWh this month</text>
        <circle cx="560" cy="320" r="14" fill="none" stroke="#3A2820" strokeWidth="2.5" />
        <circle cx="560" cy="320" r="8" fill="#7A6450" />
        <circle cx="535" cy="335" r="3" fill="#6B8E5A" className="animate-glow" />
      </g>

      {/* Light bulb shelf (foreground left) */}
      <g>
        <rect x="60" y="478" width="150" height="14" fill="#7A5A40" stroke="#3A2820" strokeWidth="2" />
        {[90, 130, 170].map((x, i) => (
          <g key={x}>
            <ellipse cx={x} cy="460" rx="14" ry="16" fill="#F5D78A" stroke="#5A4530" strokeWidth="2" />
            <rect x={x - 5} y="473" width="10" height="6" fill="#5A4530" />
            <ellipse cx={x} cy="460" rx="40" ry="22" fill="rgba(245, 215, 138, 0.3)" className="animate-glow" style={{ animationDelay: `${i * 0.5}s` }} />
          </g>
        ))}
      </g>

      <HomeDoor x={1060} />
      <Vignette />
    </SvgRoom>
  );
}

// ============== 5. Financial — the vault ==============
export function FinancialRoomBg() {
  return (
    <SvgRoom>
      <rect x="0" y="0" width="1200" height="560" fill="#3A4A38" />
      <g stroke="rgba(0, 0, 0, 0.2)" strokeWidth="1.5">
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={`h-${i}`} x1="0" y1={80 + i * 50} x2="1200" y2={80 + i * 50} />
        ))}
      </g>
      <Floor top="#4A3A28" bot="#2A1F18" />

      {/* "THE VAULT" sign */}
      <rect x="430" y="30" width="340" height="50" rx="6" fill="#D4A857" stroke="#5A4530" strokeWidth="3" />
      <text x="600" y="64" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="22" fontWeight="700" fill="#3A2820">💰 THE VAULT</text>

      {/* Round vault door — hero of the room */}
      <g>
        {/* Frame */}
        <circle cx="600" cy="320" r="190" fill="#1A1410" stroke="#5A4530" strokeWidth="6" />
        {/* Door */}
        <circle cx="600" cy="320" r="170" fill="url(#vault-steel)" stroke="#1A1410" strokeWidth="3" />
        <defs>
          <radialGradient id="vault-steel" cx="40%" cy="35%" r="60%">
            <stop offset="0%" stopColor="#6A6560" />
            <stop offset="100%" stopColor="#2A2520" />
          </radialGradient>
        </defs>
        {/* Bolts around the rim */}
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i * Math.PI * 2) / 12;
          const cx = 600 + Math.cos(angle) * 152;
          const cy = 320 + Math.sin(angle) * 152;
          return <circle key={i} cx={cx} cy={cy} r="6" fill="#7A6450" stroke="#1A1410" strokeWidth="1.5" />;
        })}
        {/* Combination dial */}
        <circle cx="600" cy="320" r="60" fill="#7A6450" stroke="#1A1410" strokeWidth="3" />
        <circle cx="600" cy="320" r="46" fill="#5A4530" />
        {/* Tick marks */}
        <g stroke="#D4A857" strokeWidth="2">
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x1 = 600 + Math.cos(rad) * 40;
            const y1 = 320 + Math.sin(rad) * 40;
            const x2 = 600 + Math.cos(rad) * 44;
            const y2 = 320 + Math.sin(rad) * 44;
            return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} />;
          })}
        </g>
        <line x1="600" y1="320" x2="600" y2="288" stroke="#D4A857" strokeWidth="3" strokeLinecap="round" />
        <circle cx="600" cy="320" r="4" fill="#D4A857" />
        {/* Handle */}
        <rect x="746" y="312" width="60" height="16" rx="6" fill="#7A6450" stroke="#1A1410" strokeWidth="2" />
        <circle cx="806" cy="320" r="14" fill="#7A6450" stroke="#1A1410" strokeWidth="2" />
      </g>

      {/* Coin stacks on the floor in front of vault */}
      <g>
        {[420, 770].map((x, gi) => (
          <g key={x}>
            {Array.from({ length: 7 }).map((_, i) => (
              <ellipse key={i} cx={x} cy={555 - i * 7} rx="22" ry="6" fill="#D4A857" stroke="#7A5A40" strokeWidth="1.5" />
            ))}
            {Array.from({ length: 5 }).map((_, i) => (
              <ellipse key={`b-${i}`} cx={x + 50} cy={560 - i * 7} rx="18" ry="5" fill="#C9B190" stroke="#7A5A40" strokeWidth="1.2" />
            ))}
          </g>
        ))}
      </g>

      {/* Ledger book on left foreground */}
      <g>
        <rect x="100" y="500" width="160" height="30" rx="3" fill="#5A2810" stroke="#1A0F08" strokeWidth="2" />
        <rect x="105" y="496" width="150" height="6" fill="#7A2C18" />
        <rect x="108" y="468" width="144" height="34" rx="2" fill="#FBF6EC" stroke="#5A4530" strokeWidth="1.5" />
        <g stroke="#7A6450" strokeWidth="0.6" opacity="0.5">
          <line x1="115" y1="478" x2="245" y2="478" />
          <line x1="115" y1="486" x2="245" y2="486" />
          <line x1="115" y1="494" x2="245" y2="494" />
        </g>
        <text x="120" y="486" fontFamily="Caveat, cursive" fontSize="13" fill="#C5705D">ledger ✶</text>
      </g>

      <HomeDoor x={1060} />
      <Vignette />
    </SvgRoom>
  );
}

// ============== 6. Medical — apothecary / medicine cabinet ==============
export function MedicalRoomBg() {
  return (
    <SvgRoom>
      <rect x="0" y="0" width="1200" height="540" fill="#FBE9D9" />
      <Floor top="#A47B5A" bot="#7A5A40" />

      {/* "MEDICAL" sign */}
      <rect x="430" y="30" width="340" height="50" rx="6" fill="#C5705D" stroke="#7A3525" strokeWidth="3" />
      <text x="600" y="64" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="22" fontWeight="700" fill="#FBF6EC">💊 APOTHECARY</text>

      {/* Wall of medicine bottle shelves */}
      <g>
        {/* Cabinet frame */}
        <rect x="160" y="120" width="880" height="380" rx="4" fill="#7A5A40" stroke="#3A2820" strokeWidth="4" />
        {/* Shelves */}
        {[180, 280, 380, 480].map((y) => (
          <rect key={y} x="160" y={y} width="880" height="8" fill="#3A2820" />
        ))}
        {/* Background of shelves */}
        <rect x="170" y="128" width="860" height="48" fill="#FBF6EC" />
        <rect x="170" y="188" width="860" height="84" fill="#FBF6EC" />
        <rect x="170" y="288" width="860" height="84" fill="#FBF6EC" />
        <rect x="170" y="388" width="860" height="84" fill="#FBF6EC" />

        {/* Bottles row 1 (top shelf) */}
        {[200, 260, 320, 380, 440, 500, 560, 620, 680, 740, 800, 860, 920, 980].map((x, i) => {
          const color = ["#C77D3D", "#6B8E5A", "#A78BCC", "#8FB8C9", "#D4A857", "#C5705D"][i % 6];
          const tall = i % 3 === 0;
          return (
            <g key={`r1-${x}`}>
              <rect x={x} y={tall ? 134 : 144} width="22" height={tall ? 38 : 28} rx="2" fill={color} stroke="#3A2820" strokeWidth="1.2" />
              <rect x={x - 2} y={tall ? 130 : 140} width="26" height="6" rx="1" fill="#FBF6EC" stroke="#3A2820" strokeWidth="0.8" />
              {/* Label */}
              <rect x={x + 2} y={tall ? 150 : 154} width="18" height="10" fill="#FBF6EC" opacity="0.8" />
              <text x={x + 11} y={tall ? 158 : 162} textAnchor="middle" fontFamily="DM Sans" fontSize="6" fontWeight="700" fill={color}>℞</text>
            </g>
          );
        })}
        {/* Bottles row 2 + 3 + 4 (similar pattern) */}
        {[200, 260, 320, 380, 440, 500, 560, 620, 680, 740, 800, 860, 920, 980].map((x, i) => {
          const color = ["#7A6450", "#D4A857", "#8FB8C9", "#C5705D", "#6B8E5A"][i % 5];
          return (
            <g key={`r2-${x}`}>
              <rect x={x} y="200" width="22" height="58" rx="2" fill={color} stroke="#3A2820" strokeWidth="1.2" />
              <rect x={x - 2} y="195" width="26" height="6" rx="1" fill="#FBF6EC" stroke="#3A2820" strokeWidth="0.8" />
            </g>
          );
        })}
        {[200, 260, 320, 380, 440, 500, 560, 620, 680, 740, 800, 860, 920, 980].map((x, i) => {
          const color = ["#A78BCC", "#C77D3D", "#9CB89A", "#E8A5B8", "#D4A857"][i % 5];
          return (
            <g key={`r3-${x}`}>
              <rect x={x} y="300" width="22" height="58" rx="2" fill={color} stroke="#3A2820" strokeWidth="1.2" />
              <rect x={x - 2} y="295" width="26" height="6" rx="1" fill="#FBF6EC" stroke="#3A2820" strokeWidth="0.8" />
            </g>
          );
        })}
        {[200, 260, 320, 380, 440, 500, 560, 620, 680, 740, 800, 860, 920, 980].map((x, i) => {
          const color = ["#6B8E5A", "#C5705D", "#7A6450", "#3D5A6E", "#D4A857"][i % 5];
          return (
            <g key={`r4-${x}`}>
              <rect x={x} y="400" width="22" height="58" rx="2" fill={color} stroke="#3A2820" strokeWidth="1.2" />
              <rect x={x - 2} y="395" width="26" height="6" rx="1" fill="#FBF6EC" stroke="#3A2820" strokeWidth="0.8" />
            </g>
          );
        })}
      </g>

      {/* First-aid kit on the floor */}
      <g>
        <rect x="140" y="500" width="120" height="60" rx="4" fill="#FBF6EC" stroke="#3A2820" strokeWidth="2.5" />
        <rect x="150" y="510" width="100" height="40" rx="3" fill="#C5705D" />
        {/* White cross */}
        <rect x="190" y="518" width="20" height="32" fill="#FBF6EC" />
        <rect x="180" y="525" width="40" height="14" fill="#FBF6EC" />
        {/* Handle */}
        <path d="M 170 500 Q 200 480 230 500" stroke="#3A2820" strokeWidth="3" fill="none" />
      </g>

      {/* Stethoscope hanging on right */}
      <g>
        {/* Hanger */}
        <circle cx="940" cy="160" r="3" fill="#3A2820" />
        {/* Tube */}
        <path d="M 940 162 Q 920 200 930 240 Q 970 260 990 220 Q 1010 200 990 162" stroke="#3A2820" strokeWidth="4" fill="none" />
        {/* Earpieces */}
        <circle cx="930" cy="240" r="6" fill="#5A4530" stroke="#3A2820" strokeWidth="1.5" />
        <circle cx="990" cy="162" r="5" fill="#5A4530" stroke="#3A2820" strokeWidth="1.5" />
        {/* Chestpiece */}
        <circle cx="960" cy="290" r="16" fill="#7A6450" stroke="#3A2820" strokeWidth="2.5" />
        <circle cx="960" cy="290" r="10" fill="#5A4530" />
        <path d="M 940 240 Q 944 270 960 280" stroke="#3A2820" strokeWidth="4" fill="none" />
      </g>

      <HomeDoor x={1060} />
      <Vignette />
    </SvgRoom>
  );
}

// ============== 7. Vehicle — garage ==============
export function VehicleRoomBg() {
  return (
    <SvgRoom>
      <rect x="0" y="0" width="1200" height="560" fill="#9CA8AD" />
      {/* Wall texture (concrete blocks) */}
      <g stroke="rgba(0, 0, 0, 0.18)" strokeWidth="1.5">
        {Array.from({ length: 7 }).map((_, i) => (
          <line key={`h-${i}`} x1="0" y1={80 + i * 80} x2="1200" y2={80 + i * 80} />
        ))}
        {Array.from({ length: 8 }).map((_, i) => {
          const row = i % 2;
          const offset = row === 0 ? 0 : 80;
          return Array.from({ length: 8 }).map((_, j) => (
            <line key={`v-${i}-${j}`} x1={offset + j * 160} y1={80 + i * 80} x2={offset + j * 160} y2={160 + i * 80} />
          ));
        })}
      </g>
      {/* Concrete floor */}
      <rect x="0" y="560" width="1200" height="240" fill="#7A8085" />
      <line x1="600" y1="560" x2="600" y2="800" stroke="rgba(0, 0, 0, 0.3)" strokeWidth="1.5" />

      {/* "GARAGE" sign */}
      <rect x="430" y="30" width="340" height="50" rx="6" fill="#3D5A6E" stroke="#1F2E3A" strokeWidth="3" />
      <text x="600" y="64" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="22" fontWeight="700" fill="#F5D78A">🚗 THE GARAGE</text>

      {/* Big garage door at the back (partially open showing driveway) */}
      <g>
        <rect x="380" y="100" width="440" height="380" fill="#7A8085" stroke="#3A3530" strokeWidth="4" />
        {/* Door panels (4 horizontal sections) */}
        {[180, 260, 340, 420].map((y) => (
          <line key={y} x1="380" y1={y} x2="820" y2={y} stroke="#3A3530" strokeWidth="2.5" />
        ))}
        {/* Window panels */}
        {[440, 540, 640, 740].map((x) => (
          <rect key={x} x={x} y="120" width="60" height="40" rx="3" fill="#A8C8D4" stroke="#3A3530" strokeWidth="2" />
        ))}
      </g>

      {/* Car silhouette parked in front of the door */}
      <g>
        {/* Body */}
        <path d="M 410 460 L 440 400 Q 480 380 540 380 L 700 380 Q 760 380 800 400 L 830 460 Z" fill="#3D5A6E" stroke="#1F2E3A" strokeWidth="3" />
        {/* Window */}
        <path d="M 480 400 Q 510 388 560 388 L 680 388 Q 720 392 740 410 L 740 420 L 480 420 Z" fill="#A8C8D4" opacity="0.9" stroke="#1F2E3A" strokeWidth="2" />
        {/* Door split */}
        <line x1="620" y1="395" x2="620" y2="460" stroke="#1F2E3A" strokeWidth="2" />
        {/* Wheels */}
        <circle cx="465" cy="478" r="26" fill="#1F1810" stroke="#3A2820" strokeWidth="2.5" />
        <circle cx="465" cy="478" r="13" fill="#5A4530" />
        <circle cx="775" cy="478" r="26" fill="#1F1810" stroke="#3A2820" strokeWidth="2.5" />
        <circle cx="775" cy="478" r="13" fill="#5A4530" />
        {/* Headlight */}
        <circle cx="822" cy="430" r="8" fill="#F5D78A" />
        <ellipse cx="850" cy="430" rx="40" ry="14" fill="#F5D78A" opacity="0.5" />
      </g>

      {/* Pegboard with tools (left wall) */}
      <g>
        <rect x="60" y="160" width="220" height="300" fill="#E8C9A5" stroke="#3A2820" strokeWidth="3" />
        {/* Holes pattern */}
        <g fill="#7A5A40">
          {Array.from({ length: 11 }).map((_, r) =>
            Array.from({ length: 8 }).map((_, c) => (
              <circle key={`${r}-${c}`} cx={75 + c * 25} cy={175 + r * 25} r="1.5" />
            ))
          )}
        </g>
        {/* Hammer */}
        <g transform="translate(105 200) rotate(-8)">
          <rect x="0" y="0" width="50" height="20" rx="2" fill="#7A5A40" stroke="#3A2820" strokeWidth="2" />
          <rect x="-6" y="2" width="14" height="16" rx="2" fill="#5A4530" stroke="#3A2820" strokeWidth="1.5" />
          <rect x="48" y="6" width="6" height="8" fill="#5A4530" />
        </g>
        {/* Wrench */}
        <g transform="translate(180 230) rotate(35)">
          <rect x="-2" y="0" width="6" height="48" fill="#7A6450" stroke="#3A2820" strokeWidth="1.5" />
          <rect x="-8" y="-6" width="18" height="14" rx="2" fill="#7A6450" stroke="#3A2820" strokeWidth="1.5" />
          <rect x="-4" y="42" width="10" height="14" rx="2" fill="#7A6450" stroke="#3A2820" strokeWidth="1.5" />
        </g>
        {/* Screwdriver */}
        <g transform="translate(110 320)">
          <rect x="0" y="0" width="8" height="40" fill="#C5705D" stroke="#3A2820" strokeWidth="1.5" />
          <rect x="2" y="40" width="4" height="32" fill="#7A6450" stroke="#3A2820" strokeWidth="1" />
        </g>
        {/* Saw */}
        <g transform="translate(160 320)">
          <rect x="0" y="0" width="60" height="10" fill="#7A6450" stroke="#3A2820" strokeWidth="1.5" />
          <path d="M 0 10 L 4 16 L 8 10 L 12 16 L 16 10 L 20 16 L 24 10 L 28 16 L 32 10 L 36 16 L 40 10 L 44 16 L 48 10 L 52 16 L 56 10 L 60 10" stroke="#3A2820" strokeWidth="1.5" fill="none" />
          <rect x="60" y="0" width="20" height="20" fill="#5A4530" />
        </g>
      </g>

      {/* Tire stack (right foreground) */}
      <g>
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <ellipse cx="980" cy={620 - i * 24} rx="60" ry="14" fill="#1F1810" stroke="#3A2820" strokeWidth="2" />
            <ellipse cx="980" cy={620 - i * 24} rx="38" ry="9" fill="#3A3530" />
            <ellipse cx="980" cy={620 - i * 24} rx="22" ry="5" fill="#5A4530" />
          </g>
        ))}
      </g>

      {/* Gas can (foreground left) */}
      <g>
        <rect x="320" y="540" width="60" height="80" rx="3" fill="#C5705D" stroke="#5A2810" strokeWidth="3" />
        <rect x="334" y="510" width="32" height="32" rx="2" fill="#7A2C18" stroke="#5A2810" strokeWidth="2.5" />
        <rect x="346" y="498" width="8" height="14" fill="#5A2810" />
        {/* Spout */}
        <path d="M 380 540 L 410 524 L 414 536 L 380 552 Z" fill="#5A2810" stroke="#3A2820" strokeWidth="1.5" />
        {/* Label */}
        <rect x="328" y="568" width="44" height="24" rx="2" fill="#FBF6EC" stroke="#5A2810" strokeWidth="1.5" />
        <text x="350" y="585" textAnchor="middle" fontFamily="DM Sans" fontSize="12" fontWeight="700" fill="#C5705D">GAS</text>
      </g>

      <HomeDoor x={1060} />
      <Vignette />
    </SvgRoom>
  );
}

// ============== 8. Family — memory wall ==============
export function FamilyRoomBg() {
  return (
    <SvgRoom>
      <rect x="0" y="0" width="1200" height="540" fill="#F5E0D0" />
      <Floor top="#A47B5A" bot="#7A5A40" />

      {/* "FAMILY" sign */}
      <rect x="430" y="30" width="340" height="50" rx="6" fill="#D4A857" stroke="#7A5A40" strokeWidth="3" />
      <text x="600" y="64" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="22" fontWeight="700" fill="#3A2820">👨‍👩‍👧 THE MEMORY WALL</text>

      {/* Polaroid string hanging across the top */}
      <path d="M 80 130 Q 600 180 1120 130" stroke="#3A2820" strokeWidth="1.5" fill="none" />
      {[140, 280, 420, 560, 700, 840, 980].map((x, i) => (
        <g key={x} transform={`rotate(${(i % 2 === 0 ? -6 : 8)} ${x} 170)`}>
          {/* Pin */}
          <circle cx={x} cy="158" r="3" fill="#C5705D" />
          {/* Polaroid */}
          <rect x={x - 28} y="162" width="56" height="70" fill="#FBF6EC" stroke="#5A4530" strokeWidth="1.5" />
          <rect x={x - 24} y="166" width="48" height="48" fill={["#E8A872", "#A78BCC", "#7BA7C9", "#E8A5B8", "#8FB87A", "#C5705D", "#D4A857"][i]} />
          <circle cx={x} cy="186" r="9" fill="#3A2820" opacity="0.4" />
          <path d={`M ${x - 14} 208 Q ${x} 200 ${x + 14} 208`} fill="#3A2820" opacity="0.4" />
          <text x={x} y="228" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="9" fill="#5A4530">
            {["'24", "'22", "'19", "'25", "'18", "'23", "'21"][i]}
          </text>
        </g>
      ))}

      {/* Grid of framed family photos on the wall */}
      <g>
        {/* Frame 1 (big center) */}
        <rect x="450" y="260" width="180" height="180" fill="#5A4530" stroke="#3A2820" strokeWidth="3" />
        <rect x="458" y="268" width="164" height="164" fill="#FBF6EC" />
        {/* Family inside */}
        <rect x="458" y="380" width="164" height="52" fill="#8FB87A" />
        <circle cx="495" cy="350" r="14" fill="#E8A872" />
        <rect x="481" y="364" width="28" height="30" fill="#A78BCC" />
        <circle cx="540" cy="345" r="16" fill="#D9B58A" />
        <rect x="524" y="361" width="32" height="34" fill="#7BA7C9" />
        <circle cx="585" cy="356" r="12" fill="#F0D5B0" />
        <rect x="573" y="368" width="24" height="26" fill="#E8A5B8" />
        <circle cx="615" cy="362" r="10" fill="#E0BD95" />
        <rect x="605" y="372" width="20" height="22" fill="#8FB87A" />

        {/* Frame 2 (left) */}
        <rect x="280" y="280" width="120" height="100" fill="#7A5A40" stroke="#3A2820" strokeWidth="2.5" />
        <rect x="286" y="286" width="108" height="88" fill="#FBF6EC" />
        <ellipse cx="340" cy="330" rx="34" ry="22" fill="#E8A872" />
        <circle cx="340" cy="316" r="14" fill="#5A4530" />

        {/* Frame 3 (right) */}
        <rect x="680" y="280" width="120" height="100" fill="#7A5A40" stroke="#3A2820" strokeWidth="2.5" />
        <rect x="686" y="286" width="108" height="88" fill="#FBF6EC" />
        <rect x="700" y="320" width="80" height="40" fill="#8FB87A" />
        <path d="M 700 320 L 740 290 L 780 320" fill="#C5705D" />
        <rect x="730" y="335" width="20" height="25" fill="#7A5A40" />

        {/* Frame 4 (bottom-left) */}
        <rect x="320" y="420" width="80" height="64" fill="#5A4530" stroke="#3A2820" strokeWidth="2" />
        <rect x="324" y="424" width="72" height="56" fill="#FBF6EC" />
        <text x="360" y="460" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="22" fill="#C5705D">♡</text>

        {/* Frame 5 (bottom-right) */}
        <rect x="680" y="420" width="80" height="64" fill="#5A4530" stroke="#3A2820" strokeWidth="2" />
        <rect x="684" y="424" width="72" height="56" fill="#FBF6EC" />
        <text x="720" y="458" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="14" fill="#5A4530">{"home ✨"}</text>
      </g>

      {/* Scrapbook open on a small desk (foreground left) */}
      <g>
        <rect x="60" y="520" width="240" height="20" rx="3" fill="#7A5A40" stroke="#3A2820" strokeWidth="2.5" />
        <rect x="80" y="540" width="14" height="60" fill="#7A5A40" />
        <rect x="266" y="540" width="14" height="60" fill="#7A5A40" />
        {/* Open scrapbook */}
        <rect x="80" y="470" width="100" height="60" rx="2" fill="#FBF6EC" stroke="#5A4530" strokeWidth="2" transform="rotate(-2 130 500)" />
        <rect x="180" y="470" width="100" height="60" rx="2" fill="#FBF6EC" stroke="#5A4530" strokeWidth="2" transform="rotate(2 230 500)" />
        {/* Spine */}
        <rect x="178" y="466" width="6" height="68" fill="#5A2810" />
        {/* Photo on left page */}
        <rect x="92" y="480" width="48" height="36" fill="#E8A872" stroke="#5A4530" strokeWidth="1" transform="rotate(-2 130 500)" />
        {/* Sticker on right page */}
        <text x="230" y="510" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="16" fill="#C5705D" transform="rotate(2 230 500)">family ✶</text>
      </g>

      {/* Trophy shelf (right) */}
      <g>
        <rect x="880" y="450" width="220" height="14" fill="#7A5A40" stroke="#3A2820" strokeWidth="2.5" />
        {/* Trophy */}
        <g>
          <rect x="908" y="416" width="22" height="34" fill="#D4A857" stroke="#5A4530" strokeWidth="1.5" />
          <rect x="900" y="408" width="38" height="10" rx="2" fill="#D4A857" stroke="#5A4530" strokeWidth="1.5" />
          <path d="M 896 412 Q 884 420 896 432" stroke="#D4A857" strokeWidth="3" fill="none" />
          <path d="M 942 412 Q 954 420 942 432" stroke="#D4A857" strokeWidth="3" fill="none" />
        </g>
        {/* Vase */}
        <g>
          <path d="M 980 412 Q 970 432 980 450 L 1010 450 Q 1020 432 1010 412 Z" fill="#C5705D" stroke="#5A2810" strokeWidth="2" />
          <ellipse cx="995" cy="412" rx="18" ry="4" fill="#7A2C18" />
          {/* Flowers */}
          <circle cx="985" cy="400" r="5" fill="#E8A5B8" />
          <circle cx="1000" cy="396" r="5" fill="#F5D78A" />
          <circle cx="1010" cy="404" r="4" fill="#8FB87A" />
          <path d="M 985 405 Q 985 415 990 420" stroke="#6B8E5A" strokeWidth="1.5" fill="none" />
          <path d="M 1010 408 Q 1006 416 1002 420" stroke="#6B8E5A" strokeWidth="1.5" fill="none" />
        </g>
        {/* Small framed photo */}
        <rect x="1050" y="420" width="38" height="30" fill="#7A5A40" stroke="#3A2820" strokeWidth="1.5" />
        <rect x="1054" y="424" width="30" height="22" fill="#8FB87A" />
      </g>

      <HomeDoor x={1060} />
      <Vignette />
    </SvgRoom>
  );
}

// --- Dispatcher: pick the room background by categoryId ---
const ROOM_MAP = {
  ids: IdsRoomBg,
  insurance: InsuranceRoomBg,
  housing: HousingRoomBg,
  utilities: UtilitiesRoomBg,
  financial: FinancialRoomBg,
  medical: MedicalRoomBg,
  vehicle: VehicleRoomBg,
  family: FamilyRoomBg,
};

export default function CategoryRoomBg({ categoryId }) {
  const Component = ROOM_MAP[categoryId] || IdsRoomBg;
  return <Component />;
}
