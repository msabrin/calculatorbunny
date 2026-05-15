import { useState, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ─── Particle colour palette ─────────────────────────────────────────────────
const TRAIL_PALETTE = [
  '#f472b6', '#e879f9', '#c084fc', '#a78bfa',
  '#fbbf24', '#67e8f9', '#f9a8d4', '#d8b4fe', '#fb7185',
];

// ─── Floating background stickers ───────────────────────────────────────────
const STICKERS = [
  { id: 1,  emoji: '✨', size: 28, x: '8%',  y: '12%', cls: 'float-1', opacity: 0.7  },
  { id: 2,  emoji: '🌸', size: 36, x: '88%', y: '8%',  cls: 'float-2', opacity: 0.65 },
  { id: 3,  emoji: '⭐', size: 22, x: '15%', y: '75%', cls: 'float-3', opacity: 0.6  },
  { id: 4,  emoji: '🌙', size: 32, x: '82%', y: '70%', cls: 'float-4', opacity: 0.55 },
  { id: 5,  emoji: '💫', size: 26, x: '5%',  y: '45%', cls: 'float-5', opacity: 0.5  },
  { id: 6,  emoji: '🌷', size: 30, x: '92%', y: '40%', cls: 'float-6', opacity: 0.6  },
  { id: 7,  emoji: '✨', size: 20, x: '75%', y: '88%', cls: 'float-7', opacity: 0.5  },
  { id: 8,  emoji: '🦋', size: 34, x: '20%', y: '90%', cls: 'float-8', opacity: 0.55 },
  { id: 9,  emoji: '🌟', size: 24, x: '50%', y: '5%',  cls: 'float-2', opacity: 0.45 },
  { id: 10, emoji: '💕', size: 26, x: '60%', y: '93%', cls: 'float-1', opacity: 0.5  },
  { id: 11, emoji: '🍄', size: 28, x: '3%',  y: '28%', cls: 'float-3', opacity: 0.45 },
  { id: 12, emoji: '🫧', size: 32, x: '95%', y: '55%', cls: 'float-6', opacity: 0.5  },
];

// ─── SVG Bunny Sticker ───────────────────────────────────────────────────────
function BunnySvg() {
  return (
    <svg
      viewBox="0 0 120 100"
      xmlns="http://www.w3.org/2000/svg"
      style={{ overflow: 'visible' }}
    >
      <ellipse cx="60" cy="85" rx="32" ry="8" fill="rgba(244,114,182,0.25)" />
      <ellipse cx="38" cy="35" rx="9" ry="26" fill="#fce7f3" stroke="#f9a8d4" strokeWidth="1.5"
        transform="rotate(-12 38 55)" />
      <ellipse cx="38" cy="35" rx="5" ry="18" fill="#fbcfe8"
        transform="rotate(-12 38 55)" />
      <ellipse cx="82" cy="35" rx="9" ry="26" fill="#fce7f3" stroke="#f9a8d4" strokeWidth="1.5"
        transform="rotate(12 82 55)" />
      <ellipse cx="82" cy="35" rx="5" ry="18" fill="#fbcfe8"
        transform="rotate(12 82 55)" />
      <ellipse cx="60" cy="88" rx="28" ry="14" fill="#fce7f3" stroke="#f9a8d4" strokeWidth="1.5" />
      <ellipse cx="33" cy="80" rx="8" ry="5" fill="#fce7f3" stroke="#f9a8d4" strokeWidth="1.2"
        transform="rotate(-20 33 80)" />
      <ellipse cx="87" cy="80" rx="8" ry="5" fill="#fce7f3" stroke="#f9a8d4" strokeWidth="1.2"
        transform="rotate(20 87 80)" />
      <ellipse cx="60" cy="65" rx="25" ry="23" fill="#fff5f8" stroke="#f9a8d4" strokeWidth="1.5" />
      <ellipse cx="45" cy="70" rx="7" ry="5" fill="rgba(249,168,212,0.45)" />
      <ellipse cx="75" cy="70" rx="7" ry="5" fill="rgba(249,168,212,0.45)" />
      <circle cx="52" cy="61" r="4.5" fill="#3b0764" />
      <circle cx="68" cy="61" r="4.5" fill="#3b0764" />
      <circle cx="54" cy="59" r="1.8" fill="white" />
      <circle cx="70" cy="59" r="1.8" fill="white" />
      <circle cx="55.5" cy="62.5" r="0.9" fill="white" />
      <circle cx="71.5" cy="62.5" r="0.9" fill="white" />
      <ellipse cx="60" cy="69" rx="2.5" ry="1.8" fill="#f9a8d4" />
      <path d="M57 71.5 Q60 74.5 63 71.5" stroke="#f9a8d4" strokeWidth="1.2" fill="none"
        strokeLinecap="round" />
      <text x="18" y="28" fontSize="10" fill="#f472b6" opacity="0.8">✦</text>
      <text x="88" y="28" fontSize="10" fill="#c084fc" opacity="0.8">✦</text>
    </svg>
  );
}

// ─── Canvas Mouse Trail ──────────────────────────────────────────────────────
function useMouseTrail(canvasRef) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animId;

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const spawn = (x, y) => {
      for (let i = 0; i < 6; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.6 + Math.random() * 2.4;
        particles.push({
          x, y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.8,
          alpha: 0.9 + Math.random() * 0.1,
          size:  2 + Math.random() * 4.5,
          color: TRAIL_PALETTE[Math.floor(Math.random() * TRAIL_PALETTE.length)],
          decay: 0.018 + Math.random() * 0.022,
        });
      }
    };

    const onMove = (e) => spawn(e.clientX, e.clientY);
    window.addEventListener('mousemove', onMove);

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles = particles.filter(p => p.alpha > 0.02);

      for (const p of particles) {
        ctx.save();
        ctx.globalAlpha  = p.alpha;
        ctx.shadowBlur   = 16;
        ctx.shadowColor  = p.color;
        ctx.fillStyle    = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        p.x  += p.vx;
        p.y  += p.vy;
        p.vy += 0.06;
        p.vx *= 0.985;
        p.alpha -= p.decay;
        p.size  *= 0.97;
      }

      animId = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, []);
}

// ─── Calculator logic ────────────────────────────────────────────────────────
function useCalculator() {
  const [display,    setDisplay]    = useState('0');
  const [equation,   setEquation]   = useState('');
  const [prevValue,  setPrevValue]  = useState(null);
  const [operator,   setOperator]   = useState(null);
  const [waitNext,   setWaitNext]   = useState(false);
  const [justEvaled, setJustEvaled] = useState(false);

  const inputDigit = useCallback((digit) => {
    if (waitNext) {
      setDisplay(String(digit));
      setWaitNext(false);
    } else {
      setDisplay(prev =>
        prev === '0' ? String(digit) : prev.length >= 12 ? prev : prev + digit
      );
    }
    setJustEvaled(false);
  }, [waitNext]);

  const inputDecimal = useCallback(() => {
    if (waitNext) {
      setDisplay('0.');
      setWaitNext(false);
      setJustEvaled(false);
      return;
    }
    if (!display.includes('.')) setDisplay(prev => prev + '.');
    setJustEvaled(false);
  }, [display, waitNext]);

  const handleOperator = useCallback((op) => {
    const current = parseFloat(display);
    if (prevValue !== null && !waitNext) {
      const result    = compute(prevValue, current, operator);
      const resultStr = formatResult(result);
      setDisplay(resultStr);
      setPrevValue(result);
      setEquation(`${resultStr} ${op}`);
    } else {
      setPrevValue(justEvaled ? parseFloat(display) : current);
      setEquation(`${display} ${op}`);
    }
    setOperator(op);
    setWaitNext(true);
    setJustEvaled(false);
  }, [display, prevValue, operator, waitNext, justEvaled]);

  const evaluate = useCallback(() => {
    if (operator === null || waitNext) return;
    const current   = parseFloat(display);
    const previous  = prevValue !== null ? prevValue : current;
    const result    = compute(previous, current, operator);
    const resultStr = formatResult(result);
    setEquation(`${previous} ${operator} ${current} =`);
    setDisplay(resultStr);
    setPrevValue(null);
    setOperator(null);
    setWaitNext(false);
    setJustEvaled(true);
  }, [display, prevValue, operator, waitNext]);

  const clear = useCallback(() => {
    setDisplay('0');
    setEquation('');
    setPrevValue(null);
    setOperator(null);
    setWaitNext(false);
    setJustEvaled(false);
  }, []);

  const toggleSign  = useCallback(() => { setDisplay(prev => String(parseFloat(prev) * -1)); }, []);
  const percentage  = useCallback(() => { setDisplay(prev => String(parseFloat(prev) / 100)); }, []);
  const backspace   = useCallback(() => {
    if (waitNext || justEvaled) return;
    setDisplay(prev => prev.length > 1 ? prev.slice(0, -1) : '0');
  }, [waitNext, justEvaled]);

  return {
    display, equation, operator, waitNext,
    inputDigit, inputDecimal, handleOperator,
    evaluate, clear, toggleSign, percentage, backspace,
  };
}

function compute(a, b, op) {
  switch (op) {
    case '+':  return a + b;
    case '−':  return a - b;
    case '×':  return a * b;
    case '÷':  return b === 0 ? NaN : a / b;
    default:   return b;
  }
}

function formatResult(n) {
  if (isNaN(n))     return 'Error';
  if (!isFinite(n)) return '∞';
  const s   = parseFloat(n.toPrecision(10));
  const str = String(s);
  return str.length > 12 ? s.toExponential(4) : str;
}

// ─── Button component ────────────────────────────────────────────────────────
function CalcButton({ label, onClick, variant = 'number', wide = false, active = false }) {
  const variantClass = {
    number:   'btn-number',
    operator: 'btn-operator',
    equals:   'btn-equals',
    function: 'btn-function',
  }[variant];

  return (
    <motion.button
      className={`calc-btn ${variantClass} ${wide ? 'col-span-2' : ''} ${active ? 'btn-op-active' : ''}`}
      style={{
        height:        '62px',
        fontSize:      label.length > 2 ? '16px' : '22px',
        letterSpacing: '-0.3px',
        fontWeight:    variant === 'operator' || variant === 'equals' ? 600 : 500,
      }}
      onClick={onClick}
      whileTap={{ scale: 0.91, y: 2 }}
      whileHover={{ scale: 1.04 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
    >
      {label}
    </motion.button>
  );
}

// ─── Main Calculator ─────────────────────────────────────────────────────────
export default function Calculator() {
  const calc      = useCalculator();
  const canvasRef = useRef(null);
  useMouseTrail(canvasRef);

  // Bunny pop-up state
  const [clickedBunnies, setClickedBunnies] = useState([]);

  const spawnBunny = useCallback((x, y) => {
    const id = Date.now() + Math.random();
    setClickedBunnies(prev => [...prev, { id, x, y }]);
  }, []);

  const removeBunny = useCallback((id) => {
    setClickedBunnies(prev => prev.filter(b => b.id !== id));
  }, []);

  // Keyboard support
  useEffect(() => {
    const handler = (e) => {
      if      (e.key >= '0' && e.key <= '9') calc.inputDigit(e.key);
      else if (e.key === '.')                 calc.inputDecimal();
      else if (e.key === '+')                 calc.handleOperator('+');
      else if (e.key === '-')                 calc.handleOperator('−');
      else if (e.key === '*')                 calc.handleOperator('×');
      else if (e.key === '/') { e.preventDefault(); calc.handleOperator('÷'); }
      else if (e.key === 'Enter' || e.key === '=') calc.evaluate();
      else if (e.key === 'Escape')    calc.clear();
      else if (e.key === 'Backspace') calc.backspace();
      else if (e.key === '%')         calc.percentage();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [calc]);

  const displayFontSize =
    calc.display.length > 10 ? '28px'
    : calc.display.length > 7  ? '36px'
    : '48px';

  return (
    <>
      <div className="relative w-full h-screen flex items-center justify-center mesh-bg overflow-hidden">

        {/* ── Canvas mouse trail (behind everything) ── */}
        <canvas
          ref={canvasRef}
          style={{
            position:      'absolute',
            inset:         0,
            width:         '100%',
            height:        '100%',
            pointerEvents: 'none',
            zIndex:        0,
          }}
        />

        {/* ── Floating background stickers ── */}
        {STICKERS.map(s => (
          <div
            key={s.id}
            className={`sticker ${s.cls}`}
            style={{ left: s.x, top: s.y, fontSize: s.size, opacity: s.opacity, position: 'absolute', zIndex: 1 }}
          >
            {s.emoji}
          </div>
        ))}

        {/* ── Soft radial glow blobs ── */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 1 }}>
          <motion.div
            className="absolute rounded-full"
            style={{
              width: 500, height: 500,
              background: 'radial-gradient(circle, rgba(244,114,182,0.22) 0%, transparent 70%)',
              top: '-10%', left: '-5%',
            }}
            animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute rounded-full"
            style={{
              width: 450, height: 450,
              background: 'radial-gradient(circle, rgba(192,132,252,0.2) 0%, transparent 70%)',
              bottom: '-8%', right: '-5%',
            }}
            animate={{ x: [0, -35, 0], y: [0, -25, 0] }}
            transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute rounded-full"
            style={{
              width: 300, height: 300,
              background: 'radial-gradient(circle, rgba(251,207,232,0.3) 0%, transparent 70%)',
              top: '40%', left: '40%',
              transform: 'translate(-50%,-50%)',
            }}
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>

        {/* ── Calculator card ── */}
        <motion.div
          className="calc-glass relative rounded-3xl"
          style={{ width: 360, padding: '28px 24px 24px', zIndex: 2 }}
          initial={{ opacity: 0, y: 40, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 22, delay: 0.1 }}
        >
          {/* ── Bunny sticker peaking over top ── */}
          <motion.div
            className="bunny-sticker absolute"
            style={{
              top: -72, left: '50%', transform: 'translateX(-50%)',
              width: 120, zIndex: 10, pointerEvents: 'none',
            }}
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0,   opacity: 1 }}
            transition={{ type: 'spring', stiffness: 180, damping: 16, delay: 0.5 }}
          >
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <BunnySvg />
            </motion.div>
          </motion.div>

          {/* ── Card top accent line ── */}
          <div
            className="absolute top-0 left-8 right-8 h-px rounded-full"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.9), transparent)' }}
          />

          {/* ── Display panel ── */}
          <div className="display-panel rounded-2xl mb-4 px-5 py-4" style={{ minHeight: 110 }}>
            <div className="text-right" style={{ minHeight: 22 }}>
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={calc.equation}
                  className="text-sm font-light tracking-wide"
                  style={{ color: 'rgba(255,182,213,0.65)', fontFamily: 'Outfit, sans-serif' }}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0  }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.2 }}
                >
                  {calc.equation || ' '}
                </motion.span>
              </AnimatePresence>
            </div>

            <div className="text-right mt-1">
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={calc.display}
                  className="number-glow font-display font-semibold"
                  style={{
                    color: '#fff', fontSize: displayFontSize,
                    lineHeight: 1.1, display: 'block',
                    letterSpacing: '-1px', fontFamily: 'Outfit, sans-serif',
                    wordBreak: 'break-all',
                  }}
                  initial={{ opacity: 0, y: 12,  scale: 0.95 }}
                  animate={{ opacity: 1, y: 0,   scale: 1    }}
                  exit={{ opacity: 0,    y: -12, scale: 1.05 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                >
                  {Number(calc.display) !== 0 || calc.display === '0'
                    ? calc.display.includes('.')
                      ? calc.display
                      : calc.display === 'Error' || calc.display === '∞'
                        ? calc.display
                        : Number(calc.display).toLocaleString('en-US', {
                            maximumFractionDigits: 0,
                            useGrouping: !calc.display.includes('e'),
                          })
                    : calc.display}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          {/* ── Button grid — click delegate spawns bunny ── */}
          <div
            className="grid grid-cols-4 gap-3"
            onClick={(e) => spawnBunny(e.clientX, e.clientY)}
          >
            {/* Row 1 */}
            <CalcButton label="AC"  onClick={calc.clear}                     variant="function" />
            <CalcButton label="+/−" onClick={calc.toggleSign}                variant="function" />
            <CalcButton label="%"   onClick={calc.percentage}                variant="function" />
            <CalcButton label="÷"   onClick={() => calc.handleOperator('÷')} variant="operator"
              active={calc.operator === '÷' && calc.waitNext} />

            {/* Row 2 */}
            <CalcButton label="7" onClick={() => calc.inputDigit('7')} />
            <CalcButton label="8" onClick={() => calc.inputDigit('8')} />
            <CalcButton label="9" onClick={() => calc.inputDigit('9')} />
            <CalcButton label="×" onClick={() => calc.handleOperator('×')} variant="operator"
              active={calc.operator === '×' && calc.waitNext} />

            {/* Row 3 */}
            <CalcButton label="4" onClick={() => calc.inputDigit('4')} />
            <CalcButton label="5" onClick={() => calc.inputDigit('5')} />
            <CalcButton label="6" onClick={() => calc.inputDigit('6')} />
            <CalcButton label="−" onClick={() => calc.handleOperator('−')} variant="operator"
              active={calc.operator === '−' && calc.waitNext} />

            {/* Row 4 */}
            <CalcButton label="1" onClick={() => calc.inputDigit('1')} />
            <CalcButton label="2" onClick={() => calc.inputDigit('2')} />
            <CalcButton label="3" onClick={() => calc.inputDigit('3')} />
            <CalcButton label="+" onClick={() => calc.handleOperator('+')} variant="operator"
              active={calc.operator === '+' && calc.waitNext} />

            {/* Row 5 */}
            <CalcButton label="0" onClick={() => calc.inputDigit('0')} wide />
            <CalcButton label="." onClick={calc.inputDecimal} />
            <CalcButton label="=" onClick={calc.evaluate} variant="equals" />
          </div>

          {/* ── Bottom decorative label ── */}
          <div className="mt-4 text-center">
            <span
              className="text-xs font-medium tracking-widest uppercase"
              style={{ color: 'rgba(244,114,182,0.6)', fontFamily: 'Outfit, sans-serif' }}
            >
              ✦ bunny calc ✦
            </span>
          </div>

          {/* ── Corner sparkles on card ── */}
          <div className="absolute top-3 left-4 text-lg opacity-40"  style={{ color: '#f9a8d4' }}>✦</div>
          <div className="absolute top-3 right-4 text-lg opacity-40" style={{ color: '#d8b4fe' }}>✦</div>
        </motion.div>
      </div>

      {/* ── Bunny click pop-ups (fixed, above all layers) ── */}
      <AnimatePresence>
        {clickedBunnies.map(b => (
          <motion.div
            key={b.id}
            style={{
              position:      'fixed',
              left:          b.x,
              top:           b.y,
              fontSize:      '32px',
              pointerEvents: 'none',
              zIndex:        9999,
              transform:     'translate(-50%, -50%)',
              willChange:    'transform, opacity',
              lineHeight:    1,
            }}
            initial={{ opacity: 1, scale: 0.3, y: 0,   rotate: -18 }}
            animate={{ opacity: 0, scale: 1.7, y: -72, rotate: 14  }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            onAnimationComplete={() => removeBunny(b.id)}
          >
            🐰
          </motion.div>
        ))}
      </AnimatePresence>
    </>
  );
}
