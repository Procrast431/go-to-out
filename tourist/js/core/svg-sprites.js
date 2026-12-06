/**
 * ==========================================================================
 * UNIFIED HIGH-FIDELITY SVG SPRITE REGISTRY (js/core/svg-sprites.js)
 * Automatically injects missing symbols & upgrades abbreviated symbols across all pages.
 * ==========================================================================
 */
(function() {
  const SYMBOL_MAP = {
    'draw-badaguan': `<symbol id="draw-badaguan" viewBox="0 0 100 100">
      <rect x="0" y="0" width="100" height="100" fill="none"/>
      <!-- Sea Waves -->
      <path d="M10 75 Q 30 70, 50 75 T 90 75" fill="none" stroke="var(--color-wave)" stroke-width="2" stroke-linecap="round" class="svg-wave-anim"/>
      <path d="M5 82 Q 25 78, 45 82 T 95 82" fill="none" stroke="var(--color-wave-secondary)" stroke-width="1.5" stroke-linecap="round" class="svg-wave-anim-slow"/>
      <!-- European House -->
      <polygon points="35 65, 65 65, 65 40, 35 40" fill="var(--color-accent-trans)" stroke="var(--color-text)" stroke-width="2"/>
      <polygon points="30 40, 50 20, 70 40" fill="var(--color-accent)" stroke="var(--color-text)" stroke-width="2"/>
      <rect x="45" y="50" width="10" height="15" fill="var(--color-text)" rx="1"/>
      <circle cx="50" cy="32" r="4" fill="var(--color-bg)" stroke="var(--color-text)" stroke-width="1.5"/>
      <!-- Pine Trees -->
      <path d="M15 65 L22 45 L29 65 Z" fill="var(--color-emerald)" opacity="0.8"/>
      <line x1="22" y1="65" x2="22" y2="70" stroke="var(--color-text)" stroke-width="2"/>
      <path d="M75 65 L80 48 L85 65 Z" fill="var(--color-emerald)" opacity="0.8"/>
      <line x1="80" y1="65" x2="80" y2="70" stroke="var(--color-text)" stroke-width="2"/>
    </symbol>`,
    'draw-beermuseum': `<symbol id="draw-beermuseum" viewBox="0 0 100 100">
      <rect x="0" y="0" width="100" height="100" fill="none"/>
      <!-- Beer Bottle -->
      <path d="M30 75 L30 45 Q30 35, 38 32 L38 20 L48 20 L48 32 Q56 35, 56 45 L56 75 Z" fill="var(--color-emerald-trans)" stroke="var(--color-text)" stroke-width="2"/>
      <!-- Label -->
      <rect x="33" y="48" width="20" height="18" fill="var(--color-accent-trans)" rx="2" stroke="var(--color-text)" stroke-width="1"/>
      <circle cx="43" cy="57" r="4" fill="var(--color-accent)"/>
      <!-- Cap -->
      <rect x="37" y="16" width="12" height="4" fill="var(--color-accent)" stroke="var(--color-text)" stroke-width="1.5"/>
      <!-- Bubbles emerging from cup -->
      <circle cx="68" cy="40" r="3" fill="var(--color-sun-glow)" opacity="0.7" class="bubble-anim-1"/>
      <circle cx="75" cy="30" r="4.5" fill="var(--color-sun-glow)" opacity="0.8" class="bubble-anim-2"/>
      <circle cx="64" cy="22" r="2.5" fill="var(--color-sun-glow)" opacity="0.6" class="bubble-anim-3"/>
      <!-- Beer Glass -->
      <path d="M60 75 L64 45 L78 45 L82 75 Z" fill="var(--color-accent-trans)" stroke="var(--color-text)" stroke-width="2"/>
      <!-- Foam cap -->
      <path d="M62 45 Q71 37, 80 45" fill="none" stroke="var(--color-text)" stroke-width="2" stroke-linecap="round"/>
      <path d="M62 45 C 60 42, 65 36, 71 40 C 75 36, 81 40, 80 45 Z" fill="var(--color-bg)" stroke="var(--color-text)" stroke-width="1.5"/>
    </symbol>`,
    'draw-cantontower': `<symbol id="draw-cantontower" viewBox="0 0 100 100">
      <rect x="0" y="0" width="100" height="100" fill="none"/>
      <path d="M10 85 Q 50 80, 90 85" fill="none" stroke="var(--color-wave)" stroke-width="1.5"/>
      <rect x="18" y="55" width="12" height="30" fill="var(--color-bg)" stroke="var(--color-text)" stroke-width="1.5" opacity="0.6"/>
      <rect x="70" y="45" width="14" height="40" fill="var(--color-bg)" stroke="var(--color-text)" stroke-width="1.5" opacity="0.6"/>
      <line x1="24" y1="58" x2="24" y2="80" stroke="var(--color-text)" stroke-width="1" stroke-dasharray="2,2"/>
      <line x1="77" y1="48" x2="77" y2="80" stroke="var(--color-text)" stroke-width="1" stroke-dasharray="2,2"/>
      <g transform="translate(40, 10)">
        <line x1="10" y1="15" x2="10" y2="0" stroke="var(--color-accent)" stroke-width="2" class="svg-sun-anim"/>
        <path d="M4 15 L16 15 L12 48 L15 75 L5 75 L8 48 Z" fill="var(--color-bg)" stroke="var(--color-text)" stroke-width="2"/>
        <path d="M4 15 Q 10 48, 5 75" fill="none" stroke="var(--color-accent)" stroke-width="1.5"/>
        <path d="M16 15 Q 10 48, 15 75" fill="none" stroke="var(--color-accent)" stroke-width="1.5"/>
        <line x1="5.5" y1="25" x2="14.5" y2="25" stroke="var(--color-text)" stroke-width="1"/>
        <line x1="7" y1="36" x2="13" y2="36" stroke="var(--color-text)" stroke-width="1"/>
        <line x1="8" y1="48" x2="12" y2="48" stroke="var(--color-text)" stroke-width="1.5"/>
        <line x1="7" y1="60" x2="13" y2="60" stroke="var(--color-text)" stroke-width="1"/>
        <line x1="5" y1="68" x2="15" y2="68" stroke="var(--color-text)" stroke-width="1"/>
      </g>
    </symbol>`,
    'draw-chinesepagoda': `<symbol id="draw-chinesepagoda" viewBox="0 0 100 100">
      <rect x="0" y="0" width="100" height="100" fill="none"/>
      <rect x="25" y="80" width="50" height="6" fill="var(--color-bg)" stroke="var(--color-text)" stroke-width="2" rx="1"/>
      <polygon points="30 80, 34 62, 66 62, 70 80" fill="var(--color-accent-trans)" stroke="var(--color-text)" stroke-width="2"/>
      <path d="M26 62 Q 50 56, 74 62" fill="none" stroke="var(--color-accent)" stroke-width="2" stroke-linecap="round"/>
      <polygon points="34 62, 37 46, 63 46, 66 62" fill="var(--color-bg)" stroke="var(--color-text)" stroke-width="2"/>
      <path d="M30 46 Q 50 42, 70 46" fill="none" stroke="var(--color-accent)" stroke-width="2" stroke-linecap="round"/>
      <polygon points="37 46, 40 30, 60 30, 63 46" fill="var(--color-accent-trans)" stroke="var(--color-text)" stroke-width="2"/>
      <path d="M34 30 Q 50 26, 66 30" fill="none" stroke="var(--color-accent)" stroke-width="2" stroke-linecap="round"/>
      <line x1="50" y1="30" x2="50" y2="15" stroke="var(--color-text)" stroke-width="2"/>
      <circle cx="50" cy="15" r="3" fill="var(--color-sun-glow)" stroke="var(--color-text)" stroke-width="1.5"/>
      <circle cx="50" cy="20" r="2" fill="var(--color-sun-glow)"/>
    </symbol>`,
    'draw-food-bagbeer': `<symbol id="draw-food-bagbeer" viewBox="0 0 100 100">
      <rect x="0" y="0" width="100" height="100" fill="none"/>
      <!-- Vinyl Bag -->
      <path d="M30 30 C 25 35, 25 75, 35 80 C 45 83, 55 83, 65 80 C 75 75, 75 35, 70 30 C 65 25, 35 25, 30 30 Z" fill="var(--color-accent-trans)" opacity="0.4" stroke="var(--color-text)" stroke-width="2" stroke-linecap="round"/>
      <!-- Bag knot / handle -->
      <circle cx="50" cy="22" r="6" fill="none" stroke="var(--color-text)" stroke-width="2"/>
      <path d="M44 22 L41 32 M56 22 L59 32" stroke="var(--color-text)" stroke-width="2"/>
      <!-- Beer fluid inside bag -->
      <path d="M30 45 C 28 50, 27 72, 35 77 C 45 81, 55 81, 65 77 C 73 72, 72 50, 70 45 C 62 48, 38 48, 30 45 Z" fill="var(--color-accent)" opacity="0.8"/>
      <!-- Straw coming out -->
      <line x1="42" y1="70" x2="24" y2="15" stroke="var(--color-text)" stroke-width="3" stroke-linecap="round"/>
      <path d="M24 15 L20 15" stroke="var(--color-text)" stroke-width="3"/>
      <!-- Condensation drops / Bubbles -->
      <circle cx="42" cy="55" r="1.5" fill="var(--color-bg)"/>
      <circle cx="58" cy="62" r="2" fill="var(--color-bg)"/>
      <circle cx="48" cy="70" r="1" fill="var(--color-bg)"/>
      <circle cx="52" cy="50" r="2.5" fill="var(--color-bg)" class="bubble-anim-3"/>
    </symbol>`,
    'draw-food-clams': `<symbol id="draw-food-clams" viewBox="0 0 100 100">
      <rect x="0" y="0" width="100" height="100" fill="none"/>
      <!-- Plate -->
      <ellipse cx="50" cy="70" rx="38" ry="12" fill="var(--color-bg)" stroke="var(--color-text)" stroke-width="2"/>
      <ellipse cx="50" cy="70" rx="32" ry="8" fill="none" stroke="var(--color-text)" stroke-width="1"/>
      <!-- Clams piled up -->
      <!-- Clam 1 (left) -->
      <path d="M28 65 Q 26 50, 38 52 Q 42 62, 38 68 Z" fill="var(--color-accent-trans)" stroke="var(--color-text)" stroke-width="1.5"/>
      <line x1="33" y1="58" x2="38" y2="60" stroke="var(--color-text)" stroke-width="1"/>
      <!-- Clam 2 (right open) -->
      <path d="M60 62 Q 54 48, 66 46 Q 74 54, 68 64 Z" fill="var(--color-accent)" stroke="var(--color-text)" stroke-width="1.5"/>
      <path d="M68 64 Q 78 50, 72 44 Q 62 48, 60 62 Z" fill="var(--color-accent-trans)" stroke="var(--color-text)" stroke-width="1"/>
      <!-- Clam 3 (center) -->
      <path d="M42 66 Q 44 54, 54 55 Q 58 64, 48 70 Z" fill="var(--color-bg)" stroke="var(--color-text)" stroke-width="1.5"/>
      <!-- Chili pieces -->
      <polygon points="46 58, 50 56, 48 60" fill="var(--color-accent)"/>
      <polygon points="58 56, 62 58, 60 54" fill="var(--color-accent)"/>
      <!-- Steaming lines -->
      <path d="M45 42 Q 48 35, 45 30" fill="none" stroke="var(--color-text)" stroke-width="1.5" stroke-linecap="round" class="svg-steam-anim-1"/>
      <path d="M55 40 Q 52 33, 55 28" fill="none" stroke="var(--color-text)" stroke-width="1.5" stroke-linecap="round" class="svg-steam-anim-2"/>
    </symbol>`,
    'draw-food-dumpling': `<symbol id="draw-food-dumpling" viewBox="0 0 100 100">
      <rect x="0" y="0" width="100" height="100" fill="none"/>
      <!-- Bamboo Steamer base -->
      <ellipse cx="50" cy="72" rx="42" ry="12" fill="var(--color-bg)" stroke="var(--color-text)" stroke-width="2"/>
      <path d="M8 72 L8 80 C 8 84, 92 84, 92 80 L92 72" fill="var(--color-accent-trans)" opacity="0.3" stroke="var(--color-text)" stroke-width="2"/>
      <line x1="8" y1="76" x2="92" y2="76" stroke="var(--color-text)" stroke-width="1"/>
      <!-- Dumplings inside -->
      <!-- Dumpling 1 -->
      <path d="M22 66 C 22 56, 38 56, 38 66 Z" fill="var(--color-bg)" stroke="var(--color-text)" stroke-width="1.5"/>
      <path d="M22 66 Q 30 62, 38 66" fill="none" stroke="var(--color-text)" stroke-width="1"/>
      <line x1="30" y1="56" x2="30" y2="62" stroke="var(--color-text)" stroke-width="1"/>
      <!-- Dumpling 2 -->
      <path d="M42 68 C 42 55, 60 55, 60 68 Z" fill="var(--color-bg)" stroke="var(--color-text)" stroke-width="1.5"/>
      <path d="M42 68 Q 51 63, 60 68" fill="none" stroke="var(--color-text)" stroke-width="1"/>
      <line x1="51" y1="55" x2="51" y2="62" stroke="var(--color-text)" stroke-width="1"/>
      <!-- Dumpling 3 -->
      <path d="M64 66 C 64 57, 78 57, 78 66 Z" fill="var(--color-bg)" stroke="var(--color-text)" stroke-width="1.5"/>
      <path d="M64 66 Q 71 62, 78 66" fill="none" stroke="var(--color-text)" stroke-width="1"/>
      <!-- Rising Steam -->
      <path d="M35 44 Q 38 36, 35 30" fill="none" stroke="var(--color-text)" stroke-width="1.5" stroke-linecap="round" class="svg-steam-anim-1"/>
      <path d="M50 42 Q 47 34, 50 28" fill="none" stroke="var(--color-text)" stroke-width="1.5" stroke-linecap="round" class="svg-steam-anim-2"/>
      <path d="M65 44 Q 68 36, 65 30" fill="none" stroke="var(--color-text)" stroke-width="1.5" stroke-linecap="round" class="svg-steam-anim-1"/>
    </symbol>`,
    'draw-food-menzi': `<symbol id="draw-food-menzi" viewBox="0 0 100 100">
      <rect x="0" y="0" width="100" height="100" fill="none"/>
      <!-- Pan / Skillet -->
      <circle cx="45" cy="68" r="32" fill="var(--color-bg)" stroke="var(--color-text)" stroke-width="2"/>
      <line x1="72" y1="80" x2="95" y2="92" stroke="var(--color-text)" stroke-width="4" stroke-linecap="round"/>
      <!-- Pan fried Menzi cubes -->
      <rect x="25" y="55" width="12" height="10" fill="var(--color-accent)" rx="1" stroke="var(--color-text)" stroke-width="1.5"/>
      <rect x="42" y="50" width="14" height="12" fill="var(--color-accent-trans)" rx="1" stroke="var(--color-text)" stroke-width="1.5"/>
      <rect x="32" y="68" width="11" height="10" fill="var(--color-accent)" rx="1" stroke="var(--color-text)" stroke-width="1.5"/>
      <rect x="48" y="66" width="13" height="11" fill="var(--color-accent-trans)" rx="1" stroke="var(--color-text)" stroke-width="1.5"/>
      <!-- Garlic sauce drizzle / Sesame seed dots -->
      <path d="M22 62 Q 40 50, 62 68" fill="none" stroke="var(--color-sun-glow)" stroke-width="2" stroke-linecap="round"/>
      <circle cx="36" cy="58" r="1" fill="var(--color-text)"/>
      <circle cx="46" cy="72" r="1" fill="var(--color-text)"/>
      <circle cx="54" cy="58" r="1.5" fill="var(--color-text)"/>
      <!-- Steam rising -->
      <path d="M38 42 Q 41 34, 38 28" fill="none" stroke="var(--color-text)" stroke-width="1.5" stroke-linecap="round" class="svg-steam-anim-1"/>
      <path d="M52 40 Q 49 32, 52 26" fill="none" stroke="var(--color-text)" stroke-width="1.5" stroke-linecap="round" class="svg-steam-anim-2"/>
    </symbol>`,
    'draw-food-wine': `<symbol id="draw-food-wine" viewBox="0 0 100 100">
      <rect x="0" y="0" width="100" height="100" fill="none"/>
      <!-- Wine Bottle -->
      <path d="M35 80 L35 44 L40 38 L40 22 L46 22 L46 38 L51 44 L51 80 Z" fill="var(--color-accent-trans)" stroke="var(--color-text)" stroke-width="2"/>
      <!-- Gold Foil on neck -->
      <rect x="40" y="24" width="6" height="6" fill="var(--color-accent)" stroke="var(--color-text)" stroke-width="1"/>
      <!-- Label -->
      <rect x="37" y="52" width="12" height="16" fill="var(--color-bg)" stroke="var(--color-text)" stroke-width="1"/>
      <line x1="40" y1="58" x2="46" y2="58" stroke="var(--color-accent)" stroke-width="1.5"/>
      <line x1="40" y1="62" x2="46" y2="62" stroke="var(--color-text)" stroke-width="1"/>
      <!-- Cork top -->
      <rect x="41" y="18" width="4" height="4" fill="var(--color-accent)" stroke="var(--color-text)" stroke-width="1"/>
      <!-- Wine Glass -->
      <path d="M58 80 L68 80 M63 80 L63 64 M58 48 Q58 64, 63 64 Q68 64, 68 48 Z" fill="none" stroke="var(--color-text)" stroke-width="2"/>
      <!-- Wine inside glass -->
      <path d="M59 55 Q63 56, 67 55 Q67 63, 63 63 Q59 63, 59 55 Z" fill="var(--color-accent)" opacity="0.8"/>
      <!-- Liquid splash bubble -->
      <circle cx="72" cy="42" r="2.5" fill="var(--color-accent)" class="bubble-anim-1"/>
      <circle cx="54" cy="45" r="1.5" fill="var(--color-accent)" class="bubble-anim-2"/>
    </symbol>`,
    'draw-gzairport': `<symbol id="draw-gzairport" viewBox="0 0 100 100">
      <rect x="0" y="0" width="100" height="100" fill="none"/>
      <path d="M10 80 Q 25 70, 40 80 Q 55 70, 70 80 Q 85 70, 95 80" fill="none" stroke="var(--color-wave-secondary)" stroke-width="1.5" stroke-dasharray="3,3"/>
      <circle cx="75" cy="25" r="8" fill="var(--color-sun-glow)" opacity="0.4" class="svg-sun-anim"/>
      <g transform="translate(15, 20) rotate(-15)">
        <path d="M10 25 C 25 22, 50 18, 60 25 C 55 28, 25 32, 10 25 Z" fill="var(--color-bg)" stroke="var(--color-text)" stroke-width="2"/>
        <polygon points="32 23, 20 6, 28 6, 42 21" fill="var(--color-accent)" stroke="var(--color-text)" stroke-width="2"/>
        <polygon points="32 27, 24 42, 32 42, 42 29" fill="var(--color-accent-trans)" stroke="var(--color-text)" stroke-width="1.5"/>
        <polygon points="12 24, 4 12, 10 12, 18 24" fill="var(--color-bg)" stroke="var(--color-text)" stroke-width="1.5"/>
      </g>
    </symbol>`,
    'draw-hotpot': `<symbol id="draw-hotpot" viewBox="0 0 100 100">
      <rect x="0" y="0" width="100" height="100" fill="none"/>
      <ellipse cx="50" cy="65" rx="36" ry="16" fill="var(--color-accent-trans)" stroke="var(--color-text)" stroke-width="2"/>
      <path d="M14 65 C 14 85, 86 85, 86 65" fill="var(--color-bg)" stroke="var(--color-text)" stroke-width="2"/>
      <path d="M50 49 C 42 57, 58 63, 50 81" fill="none" stroke="var(--color-accent)" stroke-width="2"/>
      <path d="M35 42 Q 32 32, 38 25" fill="none" stroke="var(--color-accent)" stroke-width="1.5" stroke-linecap="round" class="svg-steam-anim-1"/>
      <path d="M65 40 Q 62 30, 68 23" fill="none" stroke="var(--color-accent)" stroke-width="1.5" stroke-linecap="round" class="svg-steam-anim-2"/>
    </symbol>`,
    'draw-laoshan': `<symbol id="draw-laoshan" viewBox="0 0 100 100">
      <rect x="0" y="0" width="100" height="100" fill="none"/>
      <!-- Sea Waves -->
      <path d="M5 82 Q 30 78, 55 82 T 95 82" fill="none" stroke="var(--color-wave)" stroke-width="2" class="svg-wave-anim"/>
      <!-- Steep Mountain peaks rising from sea -->
      <polygon points="10 82, 35 32, 55 55, 75 25, 90 82" fill="var(--color-accent-trans)" opacity="0.3" stroke="var(--color-text)" stroke-width="2"/>
      <polygon points="25 82, 45 42, 60 82" fill="var(--color-bg)" opacity="0.8" stroke="var(--color-text)" stroke-width="1.5"/>
      <!-- Small Taoist temple on slope -->
      <rect x="52" y="58" width="10" height="8" fill="var(--color-bg)" stroke="var(--color-text)" stroke-width="1.5"/>
      <polygon points="50 58, 57 52, 64 58" fill="var(--color-accent)" stroke="var(--color-text)" stroke-width="1.5"/>
      <!-- Sun behind the peak -->
      <circle cx="78" cy="35" r="6" fill="var(--color-sun-glow)" class="svg-sun-anim"/>
    </symbol>`,
    'draw-pearlriver': `<symbol id="draw-pearlriver" viewBox="0 0 100 100">
      <rect x="0" y="0" width="100" height="100" fill="none"/>
      <path d="M5 80 Q 25 75, 45 80 T 85 80" fill="none" stroke="var(--color-wave)" stroke-width="2" class="svg-wave-anim"/>
      <path d="M15 86 Q 50 82, 85 86" fill="none" stroke="var(--color-wave-secondary)" stroke-width="1.5" class="svg-wave-anim-slow"/>
      <polygon points="15 70, 80 70, 70 56, 20 56" fill="var(--color-bg)" stroke="var(--color-text)" stroke-width="2"/>
      <rect x="25" y="44" width="38" height="12" fill="var(--color-accent-trans)" stroke="var(--color-text)" stroke-width="1.8" rx="1"/>
      <line x1="32" y1="44" x2="32" y2="56" stroke="var(--color-text)" stroke-width="1"/>
      <line x1="42" y1="44" x2="42" y2="56" stroke="var(--color-text)" stroke-width="1"/>
      <line x1="52" y1="44" x2="52" y2="56" stroke="var(--color-text)" stroke-width="1"/>
      <line x1="22" y1="56" x2="22" y2="35" stroke="var(--color-text)" stroke-width="1.5"/>
      <polygon points="22 35, 14 38, 22 41" fill="var(--color-accent)" stroke="var(--color-text)" stroke-width="1"/>
      <circle cx="68" cy="48" r="2" fill="var(--color-sun-glow)" opacity="0.6" class="bubble-anim-1"/>
      <circle cx="75" cy="42" r="3.5" fill="var(--color-sun-glow)" opacity="0.8" class="bubble-anim-2"/>
    </symbol>`,
    'draw-penglaige': `<symbol id="draw-penglaige" viewBox="0 0 100 100">
      <rect x="0" y="0" width="100" height="100" fill="none"/>
      <!-- Heavy Clouds / Mist (Penglai Sea Fog effect) -->
      <path d="M5 80 Q 25 70, 50 80 T 95 80" fill="none" stroke="var(--color-wave)" stroke-width="1.5"/>
      <path d="M10 70 Q 30 65, 50 72 T 90 70" fill="var(--color-bg)" opacity="0.6" class="svg-wave-anim-slow"/>
      <path d="M10 74 C 30 78, 50 68, 85 75 Z" fill="var(--color-accent-trans)" opacity="0.2"/>
      <!-- Cliffs -->
      <polygon points="25 72, 35 48, 50 50, 65 42, 75 72" fill="var(--color-bg)" stroke="var(--color-text)" stroke-width="2"/>
      <!-- Mystic Pavilion on top of the cliff -->
      <rect x="42" y="30" width="16" height="13" fill="var(--color-bg)" stroke="var(--color-text)" stroke-width="2"/>
      <path d="M38 30 Q 50 18, 62 30 Z" fill="var(--color-accent)" stroke="var(--color-text)" stroke-width="2"/>
      <line x1="42" y1="36" x2="58" y2="36" stroke="var(--color-text)" stroke-width="1"/>
      <!-- Floating Mist above -->
      <path d="M15 25 Q 25 21, 35 25" fill="none" stroke="var(--color-text)" stroke-width="1" stroke-dasharray="2,2" class="svg-wave-anim"/>
      <path d="M65 20 Q 75 16, 85 20" fill="none" stroke="var(--color-text)" stroke-width="1" stroke-dasharray="2,2" class="svg-wave-anim-slow"/>
    </symbol>`,
    'draw-skyline': `<symbol id="draw-skyline" viewBox="0 0 100 100">
      <rect x="0" y="0" width="100" height="100" fill="none"/>
      <path d="M5 82 Q 30 78, 55 82 T 95 82" fill="none" stroke="var(--color-wave)" stroke-width="2" class="svg-wave-anim"/>
      <rect x="20" y="42" width="14" height="40" fill="var(--color-bg)" stroke="var(--color-text)" stroke-width="2"/>
      <rect x="64" y="36" width="16" height="46" fill="var(--color-bg)" stroke="var(--color-text)" stroke-width="2"/>
      <line x1="48" y1="14" x2="48" y2="82" stroke="var(--color-text)" stroke-width="2.5"/>
      <circle cx="48" cy="30" r="6" fill="var(--color-accent)" stroke="var(--color-text)" stroke-width="2"/>
      <circle cx="48" cy="52" r="9" fill="var(--color-accent-trans)" stroke="var(--color-text)" stroke-width="2"/>
      <circle cx="78" cy="22" r="5" fill="var(--color-sun-glow)" class="svg-sun-anim"/>
    </symbol>`,
    'draw-xiaoyushan': `<symbol id="draw-xiaoyushan" viewBox="0 0 100 100">
      <rect x="0" y="0" width="100" height="100" fill="none"/>
      <!-- Hill -->
      <path d="M10 80 Q 50 50, 90 80" fill="none" stroke="var(--color-text)" stroke-width="2" stroke-linecap="round"/>
      <path d="M15 80 Q 50 53, 85 80" fill="var(--color-accent-trans)" opacity="0.3"/>
      <!-- Pavilion on Hill -->
      <rect x="42" y="45" width="16" height="15" fill="var(--color-bg)" stroke="var(--color-text)" stroke-width="2"/>
      <line x1="50" y1="45" x2="50" y2="60" stroke="var(--color-text)" stroke-width="1"/>
      <path d="M36 45 Q 50 32, 64 45 Z" fill="var(--color-accent)" stroke="var(--color-text)" stroke-width="2"/>
      <line x1="50" y1="32" x2="50" y2="28" stroke="var(--color-text)" stroke-width="2"/>
      <!-- Sun/Cloud -->
      <circle cx="25" cy="25" r="7" fill="var(--color-sun-glow)" class="svg-sun-anim"/>
    </symbol>`,
    'draw-yangmadao': `<symbol id="draw-yangmadao" viewBox="0 0 100 100">
      <rect x="0" y="0" width="100" height="100" fill="none"/>
      <!-- Island Outline -->
      <path d="M10 75 Q 35 60, 60 70 T 90 70" fill="var(--color-accent-trans)" opacity="0.3" stroke="var(--color-text)" stroke-width="1.5"/>
      <!-- Sea water -->
      <path d="M5 80 Q 50 85, 95 80" fill="none" stroke="var(--color-wave)" stroke-width="2" class="svg-wave-anim"/>
      <!-- Cycling Bicycle -->
      <g class="svg-bike-anim" transform="translate(30, 45)">
        <circle cx="10" cy="15" r="5" fill="none" stroke="var(--color-text)" stroke-width="1.5"/>
        <circle cx="26" cy="15" r="5" fill="none" stroke="var(--color-text)" stroke-width="1.5"/>
        <polygon points="10 15, 18 15, 22 7, 14 7" fill="none" stroke="var(--color-text)" stroke-width="1.5"/>
        <line x1="18" y1="15" x2="26" y2="15" stroke="var(--color-text)" stroke-width="1.5"/>
        <line x1="22" y1="7" x2="26" y2="15" stroke="var(--color-text)" stroke-width="1.5"/>
        <line x1="14" y1="7" x2="10" y2="15" stroke="var(--color-text)" stroke-width="1.5"/>
        <!-- Handlebar -->
        <line x1="22" y1="7" x2="20" y2="2" stroke="var(--color-text)" stroke-width="1.5"/>
        <!-- Seat -->
        <line x1="14" y1="7" x2="11" y2="5" stroke="var(--color-text)" stroke-width="1.5"/>
      </g>
      <!-- Seagulls -->
      <path d="M70 25 Q 73 22, 76 25 Q 79 22, 82 25" fill="none" stroke="var(--color-text)" stroke-width="1" class="svg-bird-anim-1"/>
    </symbol>`,
    'draw-yantaishan': `<symbol id="draw-yantaishan" viewBox="0 0 100 100">
      <rect x="0" y="0" width="100" height="100" fill="none"/>
      <!-- Wave -->
      <path d="M10 82 Q 50 76, 90 82" fill="none" stroke="var(--color-wave)" stroke-width="2" stroke-linecap="round"/>
      <!-- Lighthouse Hill -->
      <path d="M40 82 C 45 70, 55 70, 60 82" fill="var(--color-accent-trans)" opacity="0.3"/>
      <!-- Lighthouse Tower -->
      <polygon points="46 75, 54 75, 52 40, 48 40" fill="var(--color-bg)" stroke="var(--color-text)" stroke-width="2"/>
      <!-- Red Stripes -->
      <line x1="47.5" y1="62" x2="52.5" y2="62" stroke="var(--color-accent)" stroke-width="4"/>
      <line x1="48.5" y1="48" x2="51.5" y2="48" stroke="var(--color-accent)" stroke-width="4"/>
      <!-- Light Room -->
      <rect x="47" y="32" width="6" height="8" fill="var(--color-sun-glow)" stroke="var(--color-text)" stroke-width="2"/>
      <!-- Roof of lighthouse -->
      <polygon points="45 32, 50 24, 55 32" fill="var(--color-text)" stroke="var(--color-text)" stroke-width="1"/>
      <!-- Rotating Light Beam -->
      <polygon points="50 36, 10 20, 10 52" fill="var(--color-sun-glow)" opacity="0.15" class="lighthouse-beam-left"/>
      <polygon points="50 36, 90 20, 90 52" fill="var(--color-sun-glow)" opacity="0.15" class="lighthouse-beam-right"/>
    </symbol>`,
    'draw-zhanqiao': `<symbol id="draw-zhanqiao" viewBox="0 0 100 100">
      <rect x="0" y="0" width="100" height="100" fill="none"/>
      <!-- Water level -->
      <path d="M5 80 C 30 78, 60 82, 95 80" fill="none" stroke="var(--color-wave)" stroke-width="1.5"/>
      <!-- Pier stretching from left to center -->
      <line x1="5" y1="70" x2="60" y2="70" stroke="var(--color-text)" stroke-width="4" stroke-linecap="round"/>
      <line x1="15" y1="70" x2="15" y2="80" stroke="var(--color-text)" stroke-width="1.5"/>
      <line x1="30" y1="70" x2="30" y2="80" stroke="var(--color-text)" stroke-width="1.5"/>
      <line x1="45" y1="70" x2="45" y2="80" stroke="var(--color-text)" stroke-width="1.5"/>
      <!-- Huilan Pavilion at the end -->
      <rect x="58" y="52" width="24" height="18" fill="var(--color-bg)" stroke="var(--color-text)" stroke-width="2"/>
      <path d="M54 52 L 70 38 L 86 52 Z" fill="var(--color-accent)" stroke="var(--color-text)" stroke-width="2"/>
      <!-- Double tier roof -->
      <path d="M56 44 L 70 34 L 84 44 Z" fill="var(--color-accent)" stroke="var(--color-text)" stroke-width="1.5"/>
      <!-- Flagpole -->
      <line x1="70" y1="34" x2="70" y2="28" stroke="var(--color-text)" stroke-width="1.5"/>
      <!-- Seagulls flying -->
      <path d="M20 30 Q 25 25, 30 30 Q 35 25, 40 30" fill="none" stroke="var(--color-text)" stroke-width="1" class="svg-bird-anim-1"/>
      <path d="M72 24 Q 75 21, 78 24 Q 81 21, 84 24" fill="none" stroke="var(--color-text)" stroke-width="1" class="svg-bird-anim-2"/>
    </symbol>`,
    'draw-threepagodas': `<symbol id="draw-threepagodas" viewBox="0 0 100 100">
      <rect x="0" y="0" width="100" height="100" fill="none"/>
      <!-- Cangshan Mountain Backdrop -->
      <polygon points="5 80, 28 38, 50 56, 74 34, 95 80" fill="var(--color-accent-trans)" opacity="0.25" stroke="var(--color-text)" stroke-width="1.5"/>
      <!-- Water reflection line -->
      <path d="M8 84 Q 50 80, 92 84" fill="none" stroke="var(--color-wave)" stroke-width="2" class="svg-wave-anim"/>
      <!-- Left Small Pagoda -->
      <polygon points="20 80, 23 48, 29 48, 32 80" fill="var(--color-bg)" stroke="var(--color-text)" stroke-width="1.8"/>
      <line x1="19" y1="56" x2="33" y2="56" stroke="var(--color-accent)" stroke-width="1.5"/>
      <line x1="19" y1="64" x2="33" y2="64" stroke="var(--color-accent)" stroke-width="1.5"/>
      <line x1="19" y1="72" x2="33" y2="72" stroke="var(--color-accent)" stroke-width="1.5"/>
      <line x1="26" y1="48" x2="26" y2="41" stroke="var(--color-text)" stroke-width="1.5"/>
      <!-- Right Small Pagoda -->
      <polygon points="68 80, 71 48, 77 48, 80 80" fill="var(--color-bg)" stroke="var(--color-text)" stroke-width="1.8"/>
      <line x1="67" y1="56" x2="81" y2="56" stroke="var(--color-accent)" stroke-width="1.5"/>
      <line x1="67" y1="64" x2="81" y2="64" stroke="var(--color-accent)" stroke-width="1.5"/>
      <line x1="67" y1="72" x2="81" y2="72" stroke="var(--color-accent)" stroke-width="1.5"/>
      <line x1="74" y1="48" x2="74" y2="41" stroke="var(--color-text)" stroke-width="1.5"/>
      <!-- Center Tall Qianxun Pagoda -->
      <polygon points="41 80, 44 24, 56 24, 59 80" fill="var(--color-accent-trans)" stroke="var(--color-text)" stroke-width="2"/>
      <line x1="39" y1="32" x2="61" y2="32" stroke="var(--color-accent)" stroke-width="2"/>
      <line x1="39" y1="41" x2="61" y2="41" stroke="var(--color-accent)" stroke-width="2"/>
      <line x1="38" y1="50" x2="62" y2="50" stroke="var(--color-accent)" stroke-width="2"/>
      <line x1="38" y1="59" x2="62" y2="59" stroke="var(--color-accent)" stroke-width="2"/>
      <line x1="37" y1="68" x2="63" y2="68" stroke="var(--color-accent)" stroke-width="2"/>
      <line x1="50" y1="24" x2="50" y2="14" stroke="var(--color-text)" stroke-width="2"/>
      <circle cx="50" cy="14" r="3" fill="var(--color-sun-glow)" class="svg-sun-anim"/>
    </symbol>`,
    'draw-erhailake': `<symbol id="draw-erhailake" viewBox="0 0 100 100">
      <rect x="0" y="0" width="100" height="100" fill="none"/>
      <!-- Morning Sun over Erhai -->
      <circle cx="72" cy="26" r="9" fill="var(--color-sun-glow)" opacity="0.85" class="svg-sun-anim"/>
      <!-- Distant Cangshan Ridge -->
      <path d="M5 62 Q 28 42, 55 56 T 95 50 L 95 65 L 5 65 Z" fill="var(--color-accent-trans)" opacity="0.3" stroke="var(--color-text)" stroke-width="1.5"/>
      <!-- Erhai Lake Waves -->
      <path d="M5 72 Q 30 67, 55 72 T 95 72" fill="none" stroke="var(--color-wave)" stroke-width="2" class="svg-wave-anim"/>
      <path d="M10 82 Q 35 77, 60 82 T 92 82" fill="none" stroke="var(--color-wave-secondary)" stroke-width="1.5" class="svg-wave-anim-slow"/>
      <!-- Longkan Redwood Tree Silhouette on Shore -->
      <line x1="24" y1="76" x2="24" y2="30" stroke="var(--color-text)" stroke-width="2.5"/>
      <polygon points="14 60, 24 26, 34 60" fill="var(--color-accent)" opacity="0.85" stroke="var(--color-text)" stroke-width="1.5"/>
      <polygon points="16 48, 24 22, 32 48" fill="var(--color-emerald)" opacity="0.75"/>
      <!-- Wooden Pier -->
      <line x1="36" y1="68" x2="72" y2="68" stroke="var(--color-text)" stroke-width="3" stroke-linecap="round"/>
      <line x1="44" y1="68" x2="44" y2="77" stroke="var(--color-text)" stroke-width="1.8"/>
      <line x1="58" y1="68" x2="58" y2="77" stroke="var(--color-text)" stroke-width="1.8"/>
      <!-- Seagull -->
      <path d="M52 28 Q 56 24, 60 28 Q 64 24, 68 28" fill="none" stroke="var(--color-text)" stroke-width="1.3" class="svg-bird-anim-1"/>
    </symbol>`,
    'draw-xishangate': `<symbol id="draw-xishangate" viewBox="0 0 100 100">
      <rect x="0" y="0" width="100" height="100" fill="none"/>
      <!-- Dianchi Lake below -->
      <path d="M5 84 Q 35 79, 65 84 T 95 84" fill="none" stroke="var(--color-wave)" stroke-width="2" class="svg-wave-anim"/>
      <!-- Steep Xishan Cliff on Left -->
      <polygon points="8 84, 8 18, 38 26, 46 84" fill="var(--color-bg)" stroke="var(--color-text)" stroke-width="2"/>
      <!-- Carved Dragon Gate Grotto Pavilion in Cliff -->
      <rect x="22" y="42" width="18" height="14" fill="var(--color-accent-trans)" stroke="var(--color-accent)" stroke-width="2" rx="1"/>
      <path d="M19 42 Q 31 33, 43 42" fill="var(--color-accent)" stroke="var(--color-text)" stroke-width="1.8"/>
      <!-- Dianchi Suodao Cableway Line & Gondola -->
      <line x1="38" y1="28" x2="90" y2="64" stroke="var(--color-text)" stroke-width="1.5" stroke-dasharray="3,2"/>
      <line x1="68" y1="49" x2="68" y2="56" stroke="var(--color-text)" stroke-width="1.8"/>
      <rect x="61" y="56" width="14" height="11" rx="3" fill="var(--color-accent)" stroke="var(--color-text)" stroke-width="1.8"/>
      <rect x="64" y="58" width="8" height="4" fill="var(--color-bg)"/>
    </symbol>`,
    'draw-stoneforest': `<symbol id="draw-stoneforest" viewBox="0 0 100 100">
      <rect x="0" y="0" width="100" height="100" fill="none"/>
      <circle cx="78" cy="22" r="6" fill="var(--color-sun-glow)" class="svg-sun-anim"/>
      <!-- Karst Limestone Pinnacles -->
      <polygon points="14 82, 18 34, 26 28, 30 82" fill="var(--color-bg)" stroke="var(--color-text)" stroke-width="2"/>
      <polygon points="28 82, 34 20, 44 16, 48 24, 52 82" fill="var(--color-accent-trans)" stroke="var(--color-text)" stroke-width="2"/>
      <polygon points="50 82, 55 38, 63 32, 68 82" fill="var(--color-bg)" stroke="var(--color-text)" stroke-width="2"/>
      <!-- Ashima Rock Silhouette on Right -->
      <polygon points="68 82, 72 40, 80 38, 84 82" fill="var(--color-accent)" opacity="0.8" stroke="var(--color-text)" stroke-width="2"/>
      <polygon points="70 36, 76 28, 82 36" fill="var(--color-sun-glow)" stroke="var(--color-text)" stroke-width="1.5"/>
      <line x1="8" y1="82" x2="92" y2="82" stroke="var(--color-text)" stroke-width="2"/>
    </symbol>`,
    'draw-cuihulake': `<symbol id="draw-cuihulake" viewBox="0 0 100 100">
      <rect x="0" y="0" width="100" height="100" fill="none"/>
      <!-- Water & Lotus Bridge -->
      <path d="M8 82 Q 35 78, 62 82 T 92 82" fill="none" stroke="var(--color-wave)" stroke-width="2" class="svg-wave-anim"/>
      <path d="M14 74 Q 34 62, 54 74" fill="none" stroke="var(--color-text)" stroke-width="2.5"/>
      <!-- Cuihu Pavilion -->
      <rect x="24" y="48" width="20" height="16" fill="var(--color-bg)" stroke="var(--color-text)" stroke-width="2"/>
      <path d="M18 48 Q 34 34, 50 48 Z" fill="var(--color-emerald)" stroke="var(--color-text)" stroke-width="2"/>
      <!-- Huanggong East Street Yellow Wall & Sign on Right -->
      <rect x="60" y="36" width="26" height="38" rx="2" fill="var(--color-sun-glow)" opacity="0.85" stroke="var(--color-text)" stroke-width="2"/>
      <rect x="66" y="44" width="14" height="8" rx="1" fill="var(--color-accent)" stroke="var(--color-text)" stroke-width="1.5"/>
      <circle cx="73" cy="62" r="5" fill="var(--color-bg)" stroke="var(--color-text)" stroke-width="1.5"/>
    </symbol>`,
    'draw-food-qiguoji': `<symbol id="draw-food-qiguoji" viewBox="0 0 100 100">
      <rect x="0" y="0" width="100" height="100" fill="none"/>
      <!-- Jianshui Clay Steam Pot Body -->
      <ellipse cx="50" cy="68" rx="34" ry="14" fill="var(--color-accent-trans)" stroke="var(--color-text)" stroke-width="2"/>
      <path d="M16 68 C 16 86, 84 86, 84 68" fill="var(--color-accent)" opacity="0.75" stroke="var(--color-text)" stroke-width="2"/>
      <!-- Side Handles -->
      <path d="M16 66 C 8 64, 8 74, 17 74" fill="none" stroke="var(--color-text)" stroke-width="2"/>
      <path d="M84 66 C 92 64, 92 74, 83 74" fill="none" stroke="var(--color-text)" stroke-width="2"/>
      <!-- Central Steam Chimney Nozzle (汽锅) -->
      <path d="M44 68 L 47 50 L 53 50 L 56 68 Z" fill="var(--color-bg)" stroke="var(--color-text)" stroke-width="2"/>
      <ellipse cx="50" cy="50" rx="4" ry="2" fill="var(--color-sun-glow)" stroke="var(--color-text)" stroke-width="1.5"/>
      <!-- Steam plumes -->
      <path d="M48 44 Q 44 34, 49 24" fill="none" stroke="var(--color-sun-glow)" stroke-width="2" stroke-linecap="round" class="svg-steam-anim-1"/>
      <path d="M54 42 Q 58 32, 53 22" fill="none" stroke="var(--color-text)" stroke-width="1.5" stroke-linecap="round" class="svg-steam-anim-2"/>
    </symbol>`,
    'draw-food-mixian': `<symbol id="draw-food-mixian" viewBox="0 0 100 100">
      <rect x="0" y="0" width="100" height="100" fill="none"/>
      <!-- Chopsticks -->
      <line x1="22" y1="26" x2="78" y2="18" stroke="var(--color-text)" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="22" y1="32" x2="78" y2="26" stroke="var(--color-text)" stroke-width="2.2" stroke-linecap="round"/>
      <!-- Rice Noodles hanging from chopsticks -->
      <path d="M44 24 Q 42 40, 44 54" fill="none" stroke="var(--color-sun-glow)" stroke-width="2"/>
      <path d="M50 23 Q 48 40, 50 54" fill="none" stroke="var(--color-sun-glow)" stroke-width="2"/>
      <path d="M56 22 Q 54 40, 56 54" fill="none" stroke="var(--color-sun-glow)" stroke-width="2"/>
      <!-- Large Broth Bowl -->
      <ellipse cx="50" cy="58" rx="34" ry="11" fill="var(--color-accent-trans)" stroke="var(--color-text)" stroke-width="2"/>
      <path d="M16 58 C 18 84, 82 84, 84 58" fill="var(--color-bg)" stroke="var(--color-text)" stroke-width="2"/>
      <rect x="36" y="80" width="28" height="5" rx="1" fill="var(--color-accent)" stroke="var(--color-text)" stroke-width="1.5"/>
      <!-- Garnish (Quail egg & herbs) -->
      <circle cx="36" cy="58" r="5" fill="var(--color-bg)" stroke="var(--color-text)" stroke-width="1.5"/>
      <circle cx="36" cy="58" r="2" fill="var(--color-sun-glow)"/>
      <circle cx="63" cy="57" r="4" fill="var(--color-emerald)"/>
    </symbol>`,
    'draw-food-flowerpie': `<symbol id="draw-food-flowerpie" viewBox="0 0 100 100">
      <rect x="0" y="0" width="100" height="100" fill="none"/>
      <!-- Plate -->
      <ellipse cx="50" cy="74" rx="38" ry="11" fill="var(--color-bg)" stroke="var(--color-text)" stroke-width="2"/>
      <!-- Rose Flower Pastry 1 (Whole) -->
      <circle cx="36" cy="60" r="15" fill="var(--color-sun-glow)" opacity="0.85" stroke="var(--color-text)" stroke-width="2"/>
      <circle cx="36" cy="58" r="5" fill="var(--color-coral)" opacity="0.9"/>
      <!-- Rose Flower Pastry 2 (Cut showing rose filling) -->
      <path d="M52 68 A 15 15 0 0 1 82 68 Z" fill="var(--color-sun-glow)" stroke="var(--color-text)" stroke-width="2"/>
      <path d="M57 66 A 9 9 0 0 1 75 66 Z" fill="var(--color-coral)" stroke="var(--color-text)" stroke-width="1.2"/>
      <!-- Floating Rose Petals -->
      <path d="M46 34 C 42 28, 50 24, 52 30 C 54 34, 48 38, 46 34 Z" fill="var(--color-coral)" class="bubble-anim-1"/>
      <path d="M64 30 C 60 25, 68 22, 70 27 C 71 31, 66 34, 64 30 Z" fill="var(--color-accent)" class="bubble-anim-2"/>
    </symbol>`,
    'draw-food-sandaocha': `<symbol id="draw-food-sandaocha" viewBox="0 0 100 100">
      <rect x="0" y="0" width="100" height="100" fill="none"/>
      <!-- Charcoal Brazier & Clay Kaocha Pot (砂罐) on Left -->
      <rect x="16" y="68" width="28" height="10" rx="2" fill="var(--color-bg)" stroke="var(--color-text)" stroke-width="2"/>
      <path d="M22 68 L 20 44 L 40 44 L 38 68 Z" fill="var(--color-accent-trans)" stroke="var(--color-text)" stroke-width="2"/>
      <path d="M40 50 L 48 46" stroke="var(--color-text)" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M28 38 Q 25 28, 30 20" fill="none" stroke="var(--color-sun-glow)" stroke-width="1.8" stroke-linecap="round" class="svg-steam-anim-1"/>
      <!-- Three Course Tea Cups (一苦, 二甜, 三回味) on Right -->
      <path d="M52 66 L 54 76 L 62 76 L 64 66 Z" fill="var(--color-emerald)" stroke="var(--color-text)" stroke-width="1.5"/>
      <path d="M66 62 L 68 72 L 76 72 L 78 62 Z" fill="var(--color-sun-glow)" stroke="var(--color-text)" stroke-width="1.5"/>
      <path d="M80 66 L 82 76 L 90 76 L 92 66 Z" fill="var(--color-accent)" stroke="var(--color-text)" stroke-width="1.5"/>
    </symbol>`,
    'draw-sanfangqixiang': `<symbol id="draw-sanfangqixiang" viewBox="0 0 100 100">
      <rect x="0" y="0" width="100" height="100" fill="none"/>
      <!-- Ming/Qing Horse-head Gable Roofs (马头墙) -->
      <path d="M12 80 L12 48 L22 48 L22 40 L34 40 L34 32 L46 32 L46 80 Z" fill="var(--color-bg)" stroke="var(--color-text)" stroke-width="2"/>
      <path d="M10 48 L24 48 M20 40 L36 40 M32 32 L48 32" stroke="var(--color-accent)" stroke-width="2.2" stroke-linecap="round"/>
      <rect x="24" y="58" width="12" height="22" fill="var(--color-accent-trans)" stroke="var(--color-text)" stroke-width="1.5"/>
      <!-- Heart-shaped Banyan Tree (爱心树) -->
      <path d="M70 80 L70 54" stroke="var(--color-text)" stroke-width="3" stroke-linecap="round"/>
      <path d="M70 58 C 52 50, 50 32, 62 28 C 67 26, 70 32, 70 34 C 70 32, 73 26, 78 28 C 90 32, 88 50, 70 58 Z" fill="var(--color-emerald)" opacity="0.88" stroke="var(--color-text)" stroke-width="1.8"/>
      <!-- Alley Stone Line -->
      <line x1="8" y1="80" x2="92" y2="80" stroke="var(--color-text)" stroke-width="2" stroke-linecap="round"/>
    </symbol>`,
    'draw-gulangyu': `<symbol id="draw-gulangyu" viewBox="0 0 100 100">
      <rect x="0" y="0" width="100" height="100" fill="none"/>
      <!-- Sun & Sea -->
      <circle cx="78" cy="24" r="7" fill="var(--color-sun-glow)" opacity="0.85" class="svg-sun-anim"/>
      <path d="M6 80 Q 28 75, 50 80 T 94 80" fill="none" stroke="var(--color-wave)" stroke-width="2" class="svg-wave-anim"/>
      <!-- Sunlight Rock Peak & Pavilion -->
      <path d="M16 76 L26 42 L38 36 L48 48 L56 76 Z" fill="var(--color-bg)" stroke="var(--color-text)" stroke-width="2"/>
      <rect x="30" y="28" width="12" height="10" fill="var(--color-accent-trans)" stroke="var(--color-text)" stroke-width="1.5"/>
      <path d="M27 28 L36 20 L45 28 Z" fill="var(--color-accent)" stroke="var(--color-text)" stroke-width="1.5"/>
      <!-- Colonial Terracotta Villa & Ferry -->
      <rect x="58" y="54" width="24" height="18" fill="var(--color-bg)" stroke="var(--color-text)" stroke-width="1.8"/>
      <polygon points="55 54, 70 42, 85 54" fill="var(--color-accent)" stroke="var(--color-text)" stroke-width="1.8"/>
      <rect x="66" y="61" width="8" height="11" fill="var(--color-accent-trans)" stroke="var(--color-text)" stroke-width="1.2"/>
    </symbol>`,
    'draw-fudao': `<symbol id="draw-fudao" viewBox="0 0 100 100">
      <rect x="0" y="0" width="100" height="100" fill="none"/>
      <!-- Forest Canopy Trees -->
      <polygon points="14 80, 24 44, 34 80" fill="var(--color-emerald)" opacity="0.75" stroke="var(--color-text)" stroke-width="1.5"/>
      <polygon points="40 80, 52 36, 64 80" fill="var(--color-emerald)" opacity="0.88" stroke="var(--color-text)" stroke-width="1.5"/>
      <polygon points="68 80, 78 46, 88 80" fill="var(--color-emerald)" opacity="0.75" stroke="var(--color-text)" stroke-width="1.5"/>
      <!-- Elevated Steel Skywalk (福道) -->
      <path d="M8 58 Q 32 34, 54 50 T 92 38" fill="none" stroke="var(--color-accent)" stroke-width="4" stroke-linecap="round"/>
      <path d="M8 54 Q 32 30, 54 46 T 92 34" fill="none" stroke="var(--color-text)" stroke-width="1.5" stroke-linecap="round"/>
      <line x1="26" y1="45" x2="26" y2="80" stroke="var(--color-text)" stroke-width="1.5"/>
      <line x1="68" y1="46" x2="68" y2="80" stroke="var(--color-text)" stroke-width="1.5"/>
    </symbol>`,
    'draw-food-yuwan': `<symbol id="draw-food-yuwan" viewBox="0 0 100 100">
      <rect x="0" y="0" width="100" height="100" fill="none"/>
      <!-- Broth Bowl -->
      <ellipse cx="50" cy="58" rx="34" ry="12" fill="var(--color-accent-trans)" stroke="var(--color-text)" stroke-width="2"/>
      <path d="M16 58 C 18 84, 82 84, 84 58" fill="var(--color-bg)" stroke="var(--color-text)" stroke-width="2"/>
      <!-- Fish Balls (鱼丸) & Rouyan -->
      <circle cx="37" cy="57" r="7" fill="var(--color-text)" opacity="0.92" stroke="var(--color-accent)" stroke-width="1.5"/>
      <circle cx="53" cy="59" r="7.5" fill="var(--color-text)" opacity="0.95" stroke="var(--color-accent)" stroke-width="1.5"/>
      <path d="M62 58 Q 68 49, 75 58 Q 68 64, 62 58 Z" fill="var(--color-sun-glow)" stroke="var(--color-text)" stroke-width="1.3"/>
      <!-- Steam -->
      <path d="M40 42 Q 43 34, 40 27" fill="none" stroke="var(--color-text)" stroke-width="1.5" stroke-linecap="round" class="svg-steam-anim-1"/>
      <path d="M58 40 Q 55 32, 58 25" fill="none" stroke="var(--color-accent)" stroke-width="1.5" stroke-linecap="round" class="svg-steam-anim-2"/>
    </symbol>`,
    'draw-food-shacha': `<symbol id="draw-food-shacha" viewBox="0 0 100 100">
      <rect x="0" y="0" width="100" height="100" fill="none"/>
      <!-- Chopsticks -->
      <line x1="20" y1="24" x2="78" y2="18" stroke="var(--color-text)" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="20" y1="31" x2="78" y2="26" stroke="var(--color-text)" stroke-width="2.2" stroke-linecap="round"/>
      <!-- Satay Noodles (沙茶面) -->
      <path d="M46 23 Q 44 39, 46 53 M52 22 Q 50 39, 52 53" fill="none" stroke="var(--color-sun-glow)" stroke-width="2.2"/>
      <ellipse cx="50" cy="58" rx="34" ry="12" fill="var(--color-accent)" opacity="0.78" stroke="var(--color-text)" stroke-width="2"/>
      <path d="M16 58 C 18 84, 82 84, 84 58" fill="var(--color-bg)" stroke="var(--color-text)" stroke-width="2"/>
      <!-- Shrimp & Tofu Garnish -->
      <path d="M32 58 C 30 51, 41 51, 40 58" fill="none" stroke="var(--color-coral)" stroke-width="3" stroke-linecap="round"/>
      <rect x="59" y="53" width="10" height="8" rx="1.5" fill="var(--color-sun-glow)" stroke="var(--color-text)" stroke-width="1.2"/>
    </symbol>`,
    'draw-food-gingerduck': `<symbol id="draw-food-gingerduck" viewBox="0 0 100 100">
      <rect x="0" y="0" width="100" height="100" fill="none"/>
      <!-- Clay Pot (砂锅 姜母鸭) -->
      <ellipse cx="50" cy="60" rx="34" ry="13" fill="var(--color-accent-trans)" stroke="var(--color-text)" stroke-width="2"/>
      <path d="M16 60 C 16 84, 84 84, 84 60" fill="var(--color-accent)" opacity="0.72" stroke="var(--color-text)" stroke-width="2"/>
      <path d="M16 58 C 8 56, 8 66, 17 66 M84 58 C 92 56, 92 66, 83 66" fill="none" stroke="var(--color-text)" stroke-width="2"/>
      <!-- Ginger Slices -->
      <ellipse cx="42" cy="58" rx="8" ry="4" fill="var(--color-sun-glow)" stroke="var(--color-text)" stroke-width="1.3"/>
      <ellipse cx="58" cy="61" rx="9" ry="4.5" fill="var(--color-sun-glow)" stroke="var(--color-text)" stroke-width="1.3"/>
      <!-- Steam -->
      <path d="M43 42 Q 40 32, 44 24" fill="none" stroke="var(--color-sun-glow)" stroke-width="1.8" stroke-linecap="round" class="svg-steam-anim-1"/>
      <path d="M58 40 Q 61 30, 57 22" fill="none" stroke="var(--color-text)" stroke-width="1.5" stroke-linecap="round" class="svg-steam-anim-2"/>
    </symbol>`,
    'icon-beer': `<symbol id="icon-beer" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M17 11h1a3 3 0 0 1 0 6h-1"></path>
      <path d="M5 6h12v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6z"></path>
      <path d="M9 10v7"></path>
      <path d="M13 10v7"></path>
      <path d="M5 6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2"></path>
    </symbol>`,
    'icon-compass': `<symbol id="icon-compass" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon>
    </symbol>`,
    'icon-location': `<symbol id="icon-location" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
      <circle cx="12" cy="10" r="3"></circle>
    </symbol>`,
    'icon-star': `<symbol id="icon-star" viewBox="0 0 24 24" fill="currentColor">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
    </symbol>`,
    'icon-tag': `<symbol id="icon-tag" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path>
      <line x1="7" y1="7" x2="7.01" y2="7"></line>
    </symbol>`,
  };

  function injectSprites() {
    let svgContainer = document.getElementById("unified-svg-sprite") || document.querySelector("svg.svg-sprite-defs");
    if (!svgContainer) {
      svgContainer = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svgContainer.id = "unified-svg-sprite";
      svgContainer.setAttribute("class", "svg-sprite-defs");
      svgContainer.setAttribute("aria-hidden", "true");
      svgContainer.style.display = "none";
      document.body.appendChild(svgContainer);
    }

    let injectedCount = 0;

    Object.entries(SYMBOL_MAP).forEach(([symId, symMarkup]) => {
      if (document.getElementById(symId)) return;
      const temp = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      temp.innerHTML = symMarkup.trim();
      const newSym = temp.firstElementChild;
      if (newSym) {
        svgContainer.appendChild(newSym);
        injectedCount++;
      }
    });

    window.__SVG_SPRITE_STATS__ = {
      totalRegistered: Object.keys(SYMBOL_MAP).length,
      injectedCount,
      availableSymbols: Object.keys(SYMBOL_MAP)
    };
  }

  window.TravelSpriteRegistry = {
    getSymbols: () => Object.keys(SYMBOL_MAP),
    hasSymbol: (id) => Boolean(SYMBOL_MAP[id] || document.getElementById(id)),
    refresh: injectSprites
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", injectSprites);
  } else {
    injectSprites();
  }
})();
