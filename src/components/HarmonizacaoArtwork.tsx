export function HarmonizacaoArtwork() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full h-full min-h-[260px] bg-gradient-to-br from-[#EFEAE0] via-[#F5F2EC] to-[#E6EFEF] flex items-center justify-center overflow-hidden p-8"
    >
      <svg
        viewBox="0 0 360 270"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full max-w-[340px] max-h-[260px]"
      >
        {/* Architectural golden-proportion arcs */}
        <circle cx="180" cy="135" r="112" stroke="#0F4C54" strokeOpacity="0.14" strokeWidth="0.9" />
        <circle cx="180" cy="135" r="78" stroke="#0F4C54" strokeOpacity="0.18" strokeWidth="0.9" />
        <line x1="36" y1="135" x2="324" y2="135" stroke="#0F4C54" strokeOpacity="0.14" strokeWidth="0.8" />
        <line x1="180" y1="16" x2="180" y2="254" stroke="#0F4C54" strokeOpacity="0.14" strokeWidth="0.8" />

        {/* Subtle minimalist facial profile & proportion curves */}
        <path
          d="M174 44C202 44 221 63 221 93C221 106 218 117 224 126C228 132 232 136 227 142C223 146 219 148 220 153C221 158 225 160 223 165C220 170 216 171 217 177C218 184 221 196 212 206C203 216 188 222 174 222"
          stroke="#0F4C54"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <path
          d="M174 44C144 44 122 69 122 108C122 142 134 176 151 198C159 209 166 222 174 222"
          stroke="#0F4C54"
          strokeOpacity="0.45"
          strokeWidth="1"
          strokeLinecap="round"
        />
        {/* Delicate horizontal thirds reference markers */}
        <line x1="112" y1="88" x2="248" y2="88" stroke="#0F4C54" strokeOpacity="0.28" strokeDasharray="3 4" strokeWidth="0.8" />
        <line x1="112" y1="142" x2="248" y2="142" stroke="#0F4C54" strokeOpacity="0.28" strokeDasharray="3 4" strokeWidth="0.8" />
        <line x1="112" y1="186" x2="248" y2="186" stroke="#0F4C54" strokeOpacity="0.28" strokeDasharray="3 4" strokeWidth="0.8" />

        {/* Subtle botanical eucalyptus accent line */}
        <path
          d="M84 218C92 192 98 164 98 134"
          stroke="#0F4C54"
          strokeOpacity="0.35"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        <ellipse cx="89" cy="186" rx="10" ry="5" transform="rotate(-35 89 186)" stroke="#0F4C54" strokeOpacity="0.3" strokeWidth="0.8" />
        <ellipse cx="105" cy="166" rx="10" ry="5" transform="rotate(32 105 166)" stroke="#0F4C54" strokeOpacity="0.3" strokeWidth="0.8" />
        <ellipse cx="90" cy="146" rx="9" ry="4.5" transform="rotate(-30 90 146)" stroke="#0F4C54" strokeOpacity="0.3" strokeWidth="0.8" />

        {/* Symmetry reference intersections */}
        <circle cx="180" cy="88" r="2.2" fill="#0F4C54" fillOpacity="0.6" />
        <circle cx="180" cy="142" r="2.2" fill="#0F4C54" fillOpacity="0.6" />
        <circle cx="180" cy="186" r="2.2" fill="#0F4C54" fillOpacity="0.6" />
      </svg>
    </div>
  );
}
