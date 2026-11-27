import { motion } from 'framer-motion'

const SKIN_M = '#e2aa82'
const SKIN_F = '#efbd98'
const HAIR = '#1f1410'
const NAVY = '#1f2d5a'
const TEAL = '#0f5e63'
const GOLD = '#d4af37'

const heartPath =
  'M0 4 C0 -2 -8 -2 -8 4 C-8 9 0 13 0 17 C0 13 8 9 8 4 C8 -2 0 -2 0 4Z'

const enter = (x, delay = 0) => ({
  initial: { opacity: 0, x },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 1.1, delay, ease: [0.2, 0.7, 0.2, 1] },
})

export default function Couple() {
  return (
    <svg className="couple-svg" viewBox="0 0 600 460" role="img" aria-label="Illustration of Manish kneeling with a ring and Muskan smiling, with their husky puppy">
      <defs>
        <linearGradient id="tealG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#13777c" />
          <stop offset="1" stopColor="#0a4a4f" />
        </linearGradient>
        <linearGradient id="navyG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2b3d75" />
          <stop offset="1" stopColor="#172247" />
        </linearGradient>
        <pattern id="goldDots" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="8" cy="8" r="1.4" fill={GOLD} opacity=".55" />
        </pattern>
        <pattern id="goldFlowers" width="26" height="26" patternUnits="userSpaceOnUse">
          <g transform="translate(13 13)" fill={GOLD} opacity=".7">
            <circle r="1.6" />
            <circle cx="0" cy="-4" r="1.5" />
            <circle cx="0" cy="4" r="1.5" />
            <circle cx="-4" cy="0" r="1.5" />
            <circle cx="4" cy="0" r="1.5" />
          </g>
        </pattern>
        <radialGradient id="glowG">
          <stop offset="0" stopColor="#ffe7a8" stopOpacity=".9" />
          <stop offset="1" stopColor="#ffe7a8" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* ground */}
      <ellipse cx="300" cy="434" rx="270" ry="14" fill="#7a1a2c" opacity=".09" />
      {[[120, 438, 20], [250, 440, -30], [470, 442, 40], [330, 436, 10], [520, 438, -20]].map(([x, y, r], i) => (
        <ellipse key={i} cx={x} cy={y} rx="7" ry="3.5" fill="#e8798f" opacity=".75" transform={`rotate(${r} ${x} ${y})`} />
      ))}

      {/* floating hearts */}
      <g className="hearts">
        {[[352, 210, 0], [372, 190, 1.2], [340, 180, 2.4], [366, 225, 3.4], [384, 205, 0.6]].map(([x, y, d], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <path className="heart-float" style={{ animationDelay: `${d}s` }} d={heartPath} fill={i % 2 ? '#e8798f' : '#c9405e'} />
          </g>
        ))}
      </g>

      {/* ============ BOY ============ */}
      <motion.g {...enter(-80)}>
        <g className="boy">
          {/* back leg kneeling */}
          <path d="M178 312 L166 404 L106 414" stroke="#efe2c6" strokeWidth="42" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M66 418 Q72 400 98 402 L104 426 L70 428 Z" fill="#4a2a1a" />
          {/* front leg */}
          <path d="M206 312 Q248 300 268 318 L270 404" stroke="#efe2c6" strokeWidth="42" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M218 330 Q246 318 262 330" stroke="#d8c8a6" strokeWidth="2" fill="none" />
          <path d="M248 420 Q250 404 272 404 Q300 406 308 424 Q280 430 250 428 Z" fill="#4a2a1a" />

          {/* torso - bandhgala */}
          <path d="M148 222 Q150 212 168 206 L216 206 Q234 212 236 222 L242 318 Q195 334 144 318 Z" fill="url(#navyG)" />
          <path d="M148 222 Q150 212 168 206 L216 206 Q234 212 236 222 L242 318 Q195 334 144 318 Z" fill="url(#goldDots)" />
          <path d="M192 208 L192 326" stroke={GOLD} strokeWidth="1.6" />
          {[228, 248, 268, 288, 308].map((y) => (
            <circle key={y} cx="192" cy={y} r="3.2" fill={GOLD} />
          ))}
          <path d="M214 234 l10 -6 l4 8 z" fill="#e8798f" />
          <path d="M144 318 Q195 334 242 318" stroke={GOLD} strokeWidth="2" fill="none" />

          {/* arm resting on knee */}
          <path d="M158 230 Q136 282 206 300" stroke={NAVY} strokeWidth="26" strokeLinecap="round" fill="none" />
          <ellipse cx="222" cy="302" rx="13" ry="11" fill={SKIN_M} />

          {/* neck + collar */}
          <rect x="180" y="186" width="24" height="24" fill={SKIN_M} />
          <rect x="174" y="198" width="36" height="12" rx="4" fill={NAVY} stroke={GOLD} strokeWidth="1.5" />

          {/* head */}
          <g className="boy-head">
            <ellipse cx="140" cy="150" rx="9" ry="13" fill={SKIN_M} />
            <ellipse cx="244" cy="150" rx="9" ry="13" fill={SKIN_M} />
            <ellipse cx="192" cy="146" rx="52" ry="58" fill={SKIN_M} />
            <ellipse cx="162" cy="160" rx="8" ry="4" fill="#f08a8a" opacity=".35" />
            <ellipse cx="224" cy="160" rx="8" ry="4" fill="#f08a8a" opacity=".35" />
            {/* beard */}
            <path d="M140 136 Q136 200 168 214 Q192 228 216 214 Q248 200 244 136 Q242 170 228 178 Q212 170 192 172 Q172 170 156 178 Q142 170 140 136 Z" fill="#2a1a14" />
            {/* smile */}
            <path d="M177 188 Q192 205 207 188 Z" fill="#fff" stroke="#6b2b22" strokeWidth="2" strokeLinejoin="round" />
            {/* moustache */}
            <path d="M168 184 Q180 172 192 179 Q204 172 216 184 Q204 181 192 185 Q180 181 168 184 Z" fill="#2a1a14" />
            {/* nose */}
            <path d="M190 150 Q185 165 192 168 Q197 168 199 164" stroke="#b77a58" strokeWidth="2.2" fill="none" strokeLinecap="round" />
            {/* eyes */}
            <g className="blink">
              <ellipse cx="172" cy="142" rx="6.5" ry="8" fill="#2b1a12" />
              <ellipse cx="212" cy="142" rx="6.5" ry="8" fill="#2b1a12" />
              <circle cx="174.5" cy="139" r="2.3" fill="#fff" />
              <circle cx="214.5" cy="139" r="2.3" fill="#fff" />
            </g>
            <path d="M159 126 Q172 118 185 124" stroke="#2a1a14" strokeWidth="5" strokeLinecap="round" fill="none" />
            <path d="M199 124 Q212 118 225 126" stroke="#2a1a14" strokeWidth="5" strokeLinecap="round" fill="none" />
            {/* hair - voluminous quiff */}
            <path d="M138 142 Q126 98 152 80 Q168 62 196 64 Q214 56 232 70 Q256 84 250 114 Q248 130 245 142 Q240 116 226 106 Q206 100 186 105 Q162 100 150 112 Q142 124 138 142 Z" fill={HAIR} />
            <path d="M156 88 Q176 44 224 54 Q250 62 242 92 Q224 70 198 74 Q176 76 156 88 Z" fill="#2d1e17" />
            <path d="M176 70 Q200 56 226 64" stroke="#5a3d2e" strokeWidth="2.2" fill="none" strokeLinecap="round" />
            <path d="M168 82 Q190 72 214 76" stroke="#5a3d2e" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity=".7" />
          </g>

          {/* arm offering ring */}
          <path d="M228 228 Q248 262 264 266 L296 252" stroke={NAVY} strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M286 244 L292 262" stroke={GOLD} strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="306" cy="250" rx="13" ry="11" fill={SKIN_M} />

          {/* ring box */}
          <g className="ring-box">
            <circle cx="322" cy="222" r="26" fill="url(#glowG)" className="ring-glow" />
            <path d="M304 230 L338 230 L334 210 L308 210 Z" fill="#6d0f1e" />
            <rect x="303" y="230" width="36" height="20" rx="3" fill="#9a1a2e" />
            <rect x="307" y="230" width="28" height="7" fill="#5c0815" />
            <circle cx="321" cy="231" r="6.5" fill="none" stroke={GOLD} strokeWidth="2.6" />
            <path d="M316 223 L321 217 L326 223 L321 227 Z" fill="#e9f6ff" stroke="#a7d8f5" strokeWidth=".8" />
            <path className="sparkle" d="M330 206 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 l6 -2 z" fill="#fff6c9" />
          </g>
        </g>
      </motion.g>

      {/* ============ GIRL ============ */}
      <motion.g {...enter(80, 0.2)}>
        <g className="girl">
          {/* hair back */}
          <path d="M374 108 Q350 180 358 272 Q366 302 392 292 L448 292 Q474 302 482 272 Q490 180 466 108 Z" fill={HAIR} />

          {/* dupatta */}
          <path className="dupatta" d="M452 196 Q500 230 508 320 Q510 360 500 394 L484 392 Q490 330 474 270 Q462 230 446 206 Z" fill="#14747b" opacity=".92" stroke={GOLD} strokeWidth="2" />

          {/* skirt */}
          <path d="M384 252 Q350 340 326 424 Q420 448 514 424 Q490 340 456 252 Z" fill="url(#tealG)" />
          <path d="M384 252 Q350 340 326 424 Q420 448 514 424 Q490 340 456 252 Z" fill="url(#goldFlowers)" opacity=".75" />
          <path d="M400 260 Q380 340 368 430" stroke="#08393d" strokeWidth="2" fill="none" opacity=".45" />
          <path d="M420 260 L420 440" stroke="#08393d" strokeWidth="2" fill="none" opacity=".35" />
          <path d="M440 260 Q460 340 472 430" stroke="#08393d" strokeWidth="2" fill="none" opacity=".45" />
          <path d="M332 404 Q420 428 508 404 L514 424 Q420 448 326 424 Z" fill={GOLD} opacity=".9" />
          <path d="M336 398 Q420 420 504 398" stroke={GOLD} strokeWidth="1.5" strokeDasharray="3 4" fill="none" />

          {/* waist */}
          <rect x="386" y="232" width="68" height="16" fill={SKIN_F} />
          <path d="M382 244 L458 244 L460 258 L380 258 Z" fill={GOLD} />
          {[390, 402, 414, 426, 438, 450].map((x) => (
            <circle key={x} cx={x} cy="262" r="2" fill={GOLD} />
          ))}

          {/* blouse */}
          <path d="M382 200 Q390 190 408 188 L432 188 Q450 190 458 200 L458 236 L382 236 Z" fill="#0e5459" />
          <path d="M382 200 Q390 190 408 188 L432 188 Q450 190 458 200 L458 236 L382 236 Z" fill="url(#goldFlowers)" opacity=".8" />
          <path d="M408 188 L420 208 L432 188 Z" fill={SKIN_F} />
          <path d="M382 234 L458 234" stroke={GOLD} strokeWidth="2.5" />

          {/* arm on chest */}
          <path d="M386 204 Q370 224 374 242" stroke="#0e5459" strokeWidth="20" strokeLinecap="round" fill="none" />
          <path d="M374 242 Q386 240 404 214" stroke={SKIN_F} strokeWidth="13" strokeLinecap="round" fill="none" />
          <ellipse cx="380" cy="238" rx="3" ry="7" fill="#e6e6e6" transform="rotate(-50 380 238)" />
          <ellipse cx="406" cy="210" rx="10" ry="9" fill={SKIN_F} />

          {/* neck + necklace */}
          <rect x="410" y="158" width="20" height="34" fill={SKIN_F} />
          <path d="M404 184 Q420 200 436 184" stroke="#f4f1e8" strokeWidth="5" fill="none" strokeLinecap="round" strokeDasharray="0.1 6" />
          <path d="M406 184 Q420 196 434 184" stroke="#cfd6db" strokeWidth="2" fill="none" />
          <circle cx="420" cy="194" r="3.2" fill="#7ed1c2" stroke="#fff" strokeWidth="1" />

          {/* head */}
          <g className="girl-head">
            <ellipse cx="420" cy="118" rx="44" ry="48" fill={SKIN_F} />
            <ellipse cx="395" cy="136" rx="8" ry="4.5" fill="#f07a8a" opacity=".45" />
            <ellipse cx="445" cy="136" rx="8" ry="4.5" fill="#f07a8a" opacity=".45" />
            <g className="blink blink-late">
              <ellipse cx="402" cy="120" rx="7.5" ry="9.5" fill="#2b1a12" />
              <ellipse cx="438" cy="120" rx="7.5" ry="9.5" fill="#2b1a12" />
              <circle cx="404.5" cy="116.5" r="2.6" fill="#fff" />
              <circle cx="440.5" cy="116.5" r="2.6" fill="#fff" />
            </g>
            <path d="M393 113 l-5 -4 M447 113 l5 -4" stroke="#2b1a12" strokeWidth="2" strokeLinecap="round" />
            <path d="M391 101 Q401 93 411 99" stroke="#2a1a14" strokeWidth="3" strokeLinecap="round" fill="none" />
            <path d="M429 99 Q439 93 449 101" stroke="#2a1a14" strokeWidth="3" strokeLinecap="round" fill="none" />
            <circle cx="420" cy="96" r="2.8" fill="#b0122b" />
            <path d="M419 126 Q416 134 421 135" stroke="#c98a6a" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M410 143 Q420 158 430 143 Z" fill="#a52a3c" />
            <path d="M414 150 Q420 154 426 150" stroke="#f08a9a" strokeWidth="3" strokeLinecap="round" />
            {/* hair front */}
            <path d="M374 122 Q372 64 420 62 Q468 64 466 122 Q460 92 440 82 Q430 78 420 75 Q410 78 400 82 Q380 92 374 122 Z" fill={HAIR} />
            <path d="M420 64 L420 77" stroke="#4a3226" strokeWidth="1.6" />
            <path d="M376 106 Q364 170 376 222 Q368 252 382 264 Q354 232 360 170 Q363 128 376 106 Z" fill={HAIR} />
            <path d="M464 106 Q476 170 464 222 Q472 252 458 264 Q486 232 480 170 Q477 128 464 106 Z" fill={HAIR} />
            {/* hair flower */}
            <g transform="translate(456 84)">
              {[0, 72, 144, 216, 288].map((r) => (
                <ellipse key={r} cx="0" cy="-5" rx="3.6" ry="5" fill="#fbe1e6" transform={`rotate(${r})`} />
              ))}
              <circle r="3" fill={GOLD} />
            </g>
            {/* jhumkas */}
            <g className="jhumka">
              <circle cx="376" cy="136" r="3" fill={GOLD} />
              <path d="M370 150 Q376 138 382 150 Z" fill={GOLD} />
              <circle cx="372" cy="153" r="1.3" fill={GOLD} />
              <circle cx="376" cy="154" r="1.3" fill={GOLD} />
              <circle cx="380" cy="153" r="1.3" fill={GOLD} />
            </g>
            <g className="jhumka jhumka-r">
              <circle cx="464" cy="136" r="3" fill={GOLD} />
              <path d="M458 150 Q464 138 470 150 Z" fill={GOLD} />
              <circle cx="460" cy="153" r="1.3" fill={GOLD} />
              <circle cx="464" cy="154" r="1.3" fill={GOLD} />
              <circle cx="468" cy="153" r="1.3" fill={GOLD} />
            </g>
          </g>

          {/* arm to mouth */}
          <path d="M454 204 Q472 224 466 242" stroke="#0e5459" strokeWidth="20" strokeLinecap="round" fill="none" />
          <path d="M466 242 Q462 200 442 166" stroke={SKIN_F} strokeWidth="13" strokeLinecap="round" fill="none" />
          <ellipse cx="464" cy="230" rx="3" ry="7" fill={GOLD} transform="rotate(-15 464 230)" />
          <ellipse cx="461" cy="222" rx="3" ry="7" fill="#e6e6e6" transform="rotate(-20 461 222)" />
          <ellipse cx="438" cy="158" rx="10" ry="12" fill={SKIN_F} />
          <path d="M432 150 Q436 146 442 150" stroke="#d99d7d" strokeWidth="1.4" fill="none" />
        </g>
      </motion.g>

      {/* ============ HUSKY PUP ============ */}
      <motion.g
        initial={{ opacity: 0, y: 30, scale: 0.8 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, delay: 0.9, type: 'spring' }}
        style={{ transformOrigin: '548px 420px' }}
      >
        <g className="pup">
          <g className="tail">
            <path d="M572 402 Q604 384 594 350 Q586 374 566 390 Z" fill="#5f646e" />
            <path d="M594 350 Q600 362 596 372 Q590 362 594 350 Z" fill="#f2f1ee" />
          </g>
          <ellipse cx="548" cy="406" rx="32" ry="26" fill="#efeeeb" />
          <path d="M518 402 Q522 378 548 376 Q574 378 578 402 Q562 390 548 392 Q534 390 518 402 Z" fill="#5f646e" />
          <rect x="530" y="406" width="13" height="26" rx="6" fill="#f7f6f3" />
          <rect x="553" y="406" width="13" height="26" rx="6" fill="#f7f6f3" />
          <ellipse cx="536" cy="432" rx="9" ry="5" fill="#f7f6f3" />
          <ellipse cx="560" cy="432" rx="9" ry="5" fill="#f7f6f3" />
          <g className="pup-head">
            <path d="M524 342 L518 310 L542 330 Z" fill="#3c3f46" />
            <path d="M526 336 L523 318 L536 330 Z" fill="#e7a3ad" />
            <path d="M568 342 L574 310 L550 330 Z" fill="#3c3f46" />
            <path d="M566 336 L569 318 L556 330 Z" fill="#e7a3ad" />
            <circle cx="546" cy="356" r="27" fill="#efeeeb" />
            <path d="M519 354 Q519 328 546 328 Q573 328 573 354 Q566 345 557 347 Q550 352 546 364 Q542 352 535 347 Q526 345 519 354 Z" fill="#3c3f46" />
            <path d="M546 330 L550 344 L546 356 L542 344 Z" fill="#efeeeb" />
            <circle cx="535" cy="344" r="2.4" fill="#efeeeb" />
            <circle cx="557" cy="344" r="2.4" fill="#efeeeb" />
            <g className="blink blink-pup">
              <circle cx="536" cy="356" r="4.6" fill="#5aa9e6" />
              <circle cx="556" cy="356" r="4.6" fill="#5aa9e6" />
              <circle cx="536" cy="356" r="2" fill="#111" />
              <circle cx="556" cy="356" r="2" fill="#111" />
              <circle cx="537.5" cy="354.5" r="1" fill="#fff" />
              <circle cx="557.5" cy="354.5" r="1" fill="#fff" />
            </g>
            <ellipse cx="546" cy="371" rx="12" ry="8.5" fill="#fbfaf8" />
            <ellipse cx="546" cy="366" rx="4.4" ry="3.2" fill="#1b1b1b" />
            <path className="tongue" d="M541 375 Q546 388 551 375 Z" fill="#ef7f95" />
          </g>
          <path d="M534 380 L546 386 L534 392 Z M558 380 L546 386 L558 392 Z" fill="#8d1426" />
          <circle cx="546" cy="386" r="2.6" fill={GOLD} />
        </g>
      </motion.g>
    </svg>
  )
}
