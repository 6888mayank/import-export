import React from "react";
import { Globe, MapPin, Navigation } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { Reveal } from "./Reveal";

const cardIcons = [MapPin, Navigation, Globe];

function PresenceSchematicSvg() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#C8A45D]/40 bg-[#133829] p-6 text-white shadow-lg sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C8A45D]/25 pb-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C8A45D]">
            Trade Network Schematic
          </p>
          <p className="mt-1 font-serif text-lg font-semibold text-white">
            Jodhpur HQ → Pan-India &amp; Global Corridors
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C8A45D]/40 bg-[#0D261C] px-3 py-1 text-xs font-medium text-[#E8D8B5]">
          <span className="h-2 w-2 rounded-full bg-[#C8A45D]" />
          Jodhpur, Rajasthan
        </span>
      </div>

      <div className="mt-6">
        <svg
          viewBox="0 0 640 360"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-auto w-full"
          role="img"
          aria-label="Schematic trade corridor diagram anchored at Jodhpur, Rajasthan, India radiating across India and outward toward international markets"
        >
          {/* Subtle architectural grid lines */}
          <g stroke="#C8A45D" strokeOpacity="0.12" strokeWidth="1">
            <line x1="0" y1="72" x2="640" y2="72" />
            <line x1="0" y1="144" x2="640" y2="144" />
            <line x1="0" y1="216" x2="640" y2="216" />
            <line x1="0" y1="288" x2="640" y2="288" />
            <line x1="128" y1="0" x2="128" y2="360" />
            <line x1="256" y1="0" x2="256" y2="360" />
            <line x1="384" y1="0" x2="384" y2="360" />
            <line x1="512" y1="0" x2="512" y2="360" />
          </g>

          {/* Smooth stylized India region silhouette */}
          <path
            d="M276 48C292 40 314 44 328 58C334 68 334 80 342 90C356 102 396 104 414 118C422 126 410 144 394 150C382 154 378 168 370 184C358 206 340 226 326 254C312 282 298 314 286 320C274 316 264 282 252 250C240 220 220 202 204 184C194 174 202 158 216 146C226 134 234 114 246 92C256 72 264 54 276 48Z"
            fill="#1D4D3A"
            fillOpacity="0.72"
            stroke="#C8A45D"
            strokeOpacity="0.65"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />

          {/* Outward international trade corridor arcs anchored at Jodhpur (242, 134) */}
          <path
            d="M242 134C178 124 116 122 54 134"
            stroke="#E8D8B5"
            strokeWidth="1.5"
            strokeDasharray="5 5"
            strokeOpacity="0.72"
          />
          <path
            d="M242 134C176 168 112 198 46 238"
            stroke="#E8D8B5"
            strokeWidth="1.5"
            strokeDasharray="5 5"
            strokeOpacity="0.58"
          />
          <path
            d="M242 134C362 108 476 112 582 134"
            stroke="#E8D8B5"
            strokeWidth="1.5"
            strokeDasharray="5 5"
            strokeOpacity="0.72"
          />
          <path
            d="M242 134C376 160 486 196 584 242"
            stroke="#E8D8B5"
            strokeWidth="1.5"
            strokeDasharray="5 5"
            strokeOpacity="0.58"
          />
          <path
            d="M292 288C360 318 462 322 574 294"
            stroke="#C8A45D"
            strokeWidth="1.4"
            strokeDasharray="4 5"
            strokeOpacity="0.65"
          />

          {/* Pan-India domestic distribution lines from Jodhpur */}
          <g stroke="#C8A45D" strokeWidth="1.6" strokeOpacity="0.9">
            <path d="M242 134Q264 104 282 88" />
            <path d="M242 134Q290 156 322 178" />
            <path d="M242 134Q316 130 382 138" />
            <path d="M242 134Q246 196 258 242" />
            <path d="M242 134Q276 218 290 296" />
          </g>

          {/* Domestic corridor nodes */}
          {[
            [282, 88],
            [322, 178],
            [382, 138],
            [258, 242],
            [290, 296],
          ].map(([cx, cy], idx) => (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r="4"
              fill="#FAF7F0"
              stroke="#C8A45D"
              strokeWidth="1.8"
            />
          ))}

          {/* Global corridor endpoints */}
          {[
            [54, 134],
            [46, 238],
            [582, 134],
            [584, 242],
            [574, 294],
          ].map(([cx, cy], idx) => (
            <g key={idx}>
              <circle
                cx={cx}
                cy={cy}
                r="5"
                fill="#0D261C"
                stroke="#E8D8B5"
                strokeWidth="1.5"
              />
              <circle cx={cx} cy={cy} r="2" fill="#C8A45D" />
            </g>
          ))}

          {/* Jodhpur Headquarters Highlight */}
          <circle cx="242" cy="134" r="18" fill="#C8A45D" fillOpacity="0.2" />
          <circle cx="242" cy="134" r="9" fill="#C8A45D" fillOpacity="0.45" />
          <circle
            cx="242"
            cy="134"
            r="5"
            fill="#FFFFFF"
            stroke="#133829"
            strokeWidth="2"
          />

          {/* Clean Pill Badges Positioned Clear of All Paths */}
          <g>
            <rect
              x="248"
              y="32"
              width="154"
              height="38"
              rx="6"
              fill="#0D261C"
              fillOpacity="0.94"
              stroke="#C8A45D"
              strokeOpacity="0.75"
            />
            <text
              x="259"
              y="49"
              fill="#FFFFFF"
              fontSize="12"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              Jodhpur, Rajasthan
            </text>
            <text
              x="259"
              y="63"
              fill="#C8A45D"
              fontSize="10"
              fontWeight="500"
              fontFamily="sans-serif"
            >
              Corporate Headquarters
            </text>
          </g>

          <g>
            <rect
              x="28"
              y="44"
              width="174"
              height="30"
              rx="6"
              fill="#0D261C"
              fillOpacity="0.92"
              stroke="#C8A45D"
              strokeOpacity="0.45"
            />
            <text
              x="115"
              y="63"
              textAnchor="middle"
              fill="#E8D8B5"
              fontSize="12"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              Global Trade Corridors
            </text>
          </g>

          <g>
            <rect
              x="448"
              y="44"
              width="164"
              height="30"
              rx="6"
              fill="#0D261C"
              fillOpacity="0.92"
              stroke="#C8A45D"
              strokeOpacity="0.45"
            />
            <text
              x="530"
              y="63"
              textAnchor="middle"
              fill="#E8D8B5"
              fontSize="12"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              International Buyers
            </text>
          </g>

          <g>
            <rect
              x="32"
              y="292"
              width="176"
              height="30"
              rx="6"
              fill="#0D261C"
              fillOpacity="0.92"
              stroke="#C8A45D"
              strokeOpacity="0.45"
            />
            <text
              x="120"
              y="311"
              textAnchor="middle"
              fill="#E8D8B5"
              fontSize="12"
              fontWeight="600"
              fontFamily="sans-serif"
            >
              Pan-India Distribution
            </text>
          </g>
        </svg>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-6 border-t border-[#C8A45D]/20 pt-4 text-xs text-[#E8D8B5]">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-white ring-2 ring-[#C8A45D]" />
          <span>Headquarters: Jodhpur, Rajasthan</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-0.5 w-5 bg-[#C8A45D]" />
          <span>Domestic Pan-India Network</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-0.5 w-5 border-b-2 border-dashed border-[#E8D8B5]" />
          <span>International Trade Opportunities</span>
        </div>
      </div>
    </div>
  );
}

export function PresenceSection() {
  const { presence } = siteConfig;

  return (
    <section
      id="presence"
      className="scroll-mt-24 border-b border-[#E8D8B5] bg-[#FAF7F0] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1.5px] w-8 bg-[#C8A45D]" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4A3728]">
                {presence.eyebrow}
              </span>
            </div>
            <h2 className="mt-4 font-serif text-3xl leading-tight font-semibold text-[#133829] sm:text-4xl">
              {presence.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5C534A] sm:text-base">
              {presence.description}
            </p>

            <div className="mt-8 space-y-4">
              {presence.cards.map((card, idx) => {
                const Icon = cardIcons[idx] ?? Globe;
                return (
                  <div
                    key={card.label}
                    className="flex items-start gap-4 rounded-xl border border-[#E8D8B5] bg-white p-5 shadow-xs transition-colors hover:border-[#C8A45D]"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#133829] text-[#C8A45D]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#4A3728]">
                        {card.label}
                      </p>
                      <h3 className="mt-0.5 font-serif text-xl font-semibold text-[#133829]">
                        {card.value}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#5C534A]">
                        {card.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal delayMs={120} className="lg:col-span-7">
            <PresenceSchematicSvg />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
