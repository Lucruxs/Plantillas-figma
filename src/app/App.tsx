import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { StarfieldBackground } from './components/StarfieldBackground';

// ─── PIN-style character boxes for room code ──────────────────────────────────
function PinInput({
  value,
  onChange,
  disabled,
}: {
  value: string;
  onChange: (val: string) => void;
  disabled: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const slots = Array.from({ length: 6 });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
    onChange(raw);
  };

  return (
    <div className="relative" onClick={() => inputRef.current?.focus()}>
      {/* Hidden real input */}
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={handleChange}
        disabled={disabled}
        maxLength={6}
        autoCapitalize="characters"
        className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
        autoFocus
        aria-label="Código de sesión"
      />
      {/* Visual PIN boxes */}
      <div className="flex gap-2 sm:gap-3 justify-center">
        {slots.map((_, i) => {
          const char = value[i] ?? '';
          const isActive = value.length === i;
          return (
            <motion.div
              key={i}
              animate={isActive ? {
                scale: [1, 1.02, 1]
              } : {}}
              transition={{ duration: 0.7, repeat: Infinity }}
              className="w-12 h-14 sm:w-14 sm:h-16 flex items-center justify-center text-xl sm:text-2xl font-black transition-all duration-200 select-none"
              style={{
                fontFamily: "'Orbitron', sans-serif",
                background: 'rgba(255,255,255,0.07)',
                borderWidth: '1px',
                borderStyle: 'solid',
                borderColor: char ? '#c026d3' : isActive ? '#c026d3' : 'rgba(255,255,255,0.14)',
                borderRadius: '12px',
                color: '#fff',
                boxShadow: char ? '0 0 12px rgba(192, 38, 211, 0.25)' : 'none'
              }}
            >
              {char ? (
                <motion.span
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                >
                  {char}
                </motion.span>
              ) : isActive ? (
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.9, repeat: Infinity }}
                  className="w-0.5 h-6 rounded-full inline-block"
                  style={{
                    background: '#c026d3'
                  }}
                />
              ) : null}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Team color palette ───────────────────────────────────────────────────────
const TEAM_COLORS = [
  { hex: '#3B82F6', name: 'Azul' },
  { hex: '#EF4444', name: 'Rojo' },
  { hex: '#10B981', name: 'Verde' },
  { hex: '#F59E0B', name: 'Amarillo' },
  { hex: '#8B5CF6', name: 'Morado' },
  { hex: '#F97316', name: 'Naranja' },
] as const;

// ─── Main component ───────────────────────────────────────────────────────────
export default function App() {
  const [roomCode, setRoomCode] = useState('');
  const [teamName, setTeamName] = useState('');
  const [teamColor, setTeamColor] = useState('');
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<'code' | 'tablet'>('code');

  const handleConnect = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedRoom = roomCode.trim().toUpperCase();
    const trimmedName = teamName.trim();

    if (!trimmedRoom || !trimmedName || !teamColor) {
      toast.error('Por favor completa todos los campos');
      return;
    }

    setLoading(true);

    // Mock API call
    setTimeout(() => {
      toast.success('¡Conectado exitosamente!', {
        description: `Equipo "${trimmedName}" unido a la sesión ${trimmedRoom}`,
      });
      setLoading(false);
    }, 1500);
  };

  const advanceStep = () => {
    if (roomCode.length === 6) setStep('tablet');
    else toast.error('El código tiene 6 caracteres', { description: 'Complétalo para continuar' });
  };

  return (
    <StarfieldBackground nebTarget={[9, 60, 146]}>
      <div
        className="min-h-screen w-full relative overflow-hidden flex flex-col items-center justify-center"
        style={{ fontFamily: "'Exo 2', sans-serif" }}
      >


      {/* ── Main card ── */}
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 160, damping: 22 }}
        className="relative z-10 w-full max-w-md mx-4"
      >
        <div
          className="backdrop-blur-md rounded-3xl shadow-2xl overflow-hidden"
          style={{
            background: 'rgba(255,255,255,0.055)',
            border: '1px solid rgba(255,255,255,0.11)',
            borderRadius: '20px',
            backdropFilter: 'blur(18px)',
            WebkitBackdropFilter: 'blur(18px)',
            maxWidth: '580px',
            width: '100%'
          }}
        >

          <div style={{ padding: 'clamp(32px, 5vw, 52px) clamp(28px, 5vw, 48px)' }}>
            {/* Header */}
            <div className="mb-8 text-center">
              <p style={{
                fontFamily: "'Exo 2', sans-serif",
                fontSize: '10px',
                fontWeight: 600,
                letterSpacing: '5px',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.45)',
                marginBottom: '16px'
              }}>
                PERSONALIZACIÓN
              </p>
              <h1 style={{
                fontFamily: "'Orbitron', sans-serif",
                fontSize: 'clamp(22px, 4vw, 50px)',
                fontWeight: 900,
                color: '#fff',
                letterSpacing: '2px',
                marginBottom: '12px',
                lineHeight: '1.2',
                textShadow: '0 0 40px rgba(192,38,211,0.6), 0 0 80px rgba(124,58,237,0.3)'
              }}>
                Registro de Nave y Tripulación
              </h1>
              <p style={{
                fontFamily: "'Exo 2', sans-serif",
                fontSize: 'clamp(12px, 1.6vw, 14px)',
                fontWeight: 300,
                color: 'rgba(255, 255, 255, 0.55)',
                lineHeight: '1.8',
                marginBottom: '0'
              }}>
                Definan el nombre de su nave intergaláctica y confirmen el estado inicial de su tripulación. Los profesores ya han asignado una misión inicial; estos datos son para el registro en el sistema de la UDD.
              </p>
            </div>


            {/* ── Form ── */}
            <form onSubmit={handleConnect}>
              <AnimatePresence mode="wait">
                {step === 'code' ? (
                  <motion.div
                    key="step-code"
                    initial={{ x: 30, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -30, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                    className="space-y-4"
                  >
                    <div style={{ marginBottom: '28px' }}>
                      <label style={{
                        display: 'block',
                        fontFamily: "'Orbitron', sans-serif",
                        fontSize: '10px',
                        fontWeight: 700,
                        letterSpacing: '3px',
                        textTransform: 'uppercase',
                        color: 'rgba(255,255,255,0.6)',
                        marginBottom: '12px'
                      }}>
                        Código de Sesión (Start-up)
                      </label>
                      <PinInput value={roomCode} onChange={setRoomCode} disabled={loading} />
                      <p style={{
                        fontFamily: "'Exo 2', sans-serif",
                        fontSize: '11px',
                        fontWeight: 300,
                        color: 'rgba(255, 255, 255, 0.35)',
                        marginTop: '10px',
                        lineHeight: '1.5'
                      }}>
                        Tu profesor te dará este código
                      </p>
                    </div>

                    <motion.button
                      type="button"
                      onClick={advanceStep}
                      whileTap={{ scale: 0.98 }}
                      whileHover={{
                        scale: roomCode.length === 6 ? 1.02 : 1,
                        filter: roomCode.length === 6 ? 'brightness(1.15)' : 'none',
                        y: roomCode.length === 6 ? -2 : 0
                      }}
                      disabled={roomCode.length !== 6}
                      className="w-full transition-all duration-200 flex items-center justify-center gap-2"
                      style={{
                        fontFamily: "'Orbitron', sans-serif",
                        fontSize: '12px',
                        fontWeight: 700,
                        letterSpacing: '3px',
                        textTransform: 'uppercase',
                        color: '#fff',
                        background: roomCode.length === 6
                          ? 'linear-gradient(135deg, #093c92 0%, #c026d3 100%)'
                          : 'rgba(255,255,255,0.08)',
                        border: 'none',
                        borderRadius: '14px',
                        padding: '18px 36px',
                        cursor: roomCode.length === 6 ? 'pointer' : 'not-allowed',
                        boxShadow: roomCode.length === 6
                          ? '0 4px 24px rgba(192,38,211,0.35)'
                          : 'none',
                        whiteSpace: 'nowrap',
                        opacity: roomCode.length === 6 ? 1 : 0.4
                      }}
                    >
                      Continuar
                      <motion.span
                        animate={roomCode.length === 6 ? { x: [0, 3, 0] } : {}}
                        transition={{ duration: 1, repeat: Infinity }}
                      >
                        ›
                      </motion.span>
                    </motion.button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="step-tablet"
                    initial={{ x: 30, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -30, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                  >
                    {/* Team name input */}
                    <div style={{ marginBottom: '28px' }}>
                      <label
                        htmlFor="teamName"
                        style={{
                          display: 'block',
                          fontFamily: "'Orbitron', sans-serif",
                          fontSize: '10px',
                          fontWeight: 700,
                          letterSpacing: '3px',
                          textTransform: 'uppercase',
                          color: 'rgba(255,255,255,0.6)',
                          marginBottom: '12px'
                        }}
                      >
                        Nombre de la Nave (Start-up)
                      </label>
                      <input
                        id="teamName"
                        type="text"
                        placeholder="Ej: Rocket Labs, Alpha Solutions..."
                        value={teamName}
                        onChange={(e) => setTeamName(e.target.value)}
                        disabled={loading}
                        autoFocus
                        maxLength={50}
                        className="w-full px-5 focus:outline-none transition-all"
                        style={{
                          height: 'clamp(52px, 7vh, 60px)',
                          border: '1px solid rgba(255, 255, 255, 0.14)',
                          borderRadius: '14px',
                          color: '#fff',
                          background: 'rgba(255,255,255,0.07)',
                          fontFamily: "'Exo 2', sans-serif",
                          fontSize: '15px',
                          fontWeight: 400
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = '#c026d3';
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = 'rgba(255, 255, 255, 0.14)';
                        }}
                      />
                    </div>

                    {/* Estado Operativo */}
                    <div style={{ marginBottom: '32px' }}>
                      <label style={{
                        display: 'block',
                        fontFamily: "'Orbitron', sans-serif",
                        fontSize: '10px',
                        fontWeight: 700,
                        letterSpacing: '3px',
                        textTransform: 'uppercase',
                        color: 'rgba(255,255,255,0.6)',
                        marginBottom: '16px'
                      }}>
                        Estado Operativo de la Tripulación
                      </label>
                      <div className="grid grid-cols-2 gap-4">
                        {[
                          { icon: '🛸', name: 'Equipo Veterano', desc: 'Ya hemos superado juntos a otras misiones y nos conocemos bien como tripulación.', tag: 'Ya nos conocemos', color: '#093c92' },
                          { icon: '🌌', name: 'Primera Misión', desc: 'Somos nuevos tripulantes — esta es nuestra primer vuelo juntos en el cosmos.', tag: 'No nos conocemos', color: '#c026d3' }
                        ].map((option, idx) => {
                          const isSelected = teamColor === option.name;
                          return (
                            <motion.button
                              key={idx}
                              type="button"
                              onClick={() => setTeamColor(option.name)}
                              disabled={loading}
                              whileHover={{ scale: 1.02, y: -4 }}
                              whileTap={{ scale: 0.98 }}
                              className="relative text-center cursor-pointer transition-all"
                              style={{
                                padding: '28px 20px 24px',
                                borderRadius: '22px',
                                background: isSelected ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.04)',
                                border: `1px solid ${isSelected ? option.color + '99' : 'rgba(255,255,255,0.1)'}`,
                                backdropFilter: 'blur(16px)',
                                boxShadow: isSelected ? `0 12px 40px ${option.color}40` : 'none',
                                overflow: 'hidden',
                                position: 'relative'
                              }}
                            >
                              {isSelected && (
                                <div style={{
                                  position: 'absolute',
                                  inset: 0,
                                  background: `radial-gradient(ellipse at 50% 0%, ${option.color}30 0%, transparent 70%)`,
                                  borderRadius: '22px',
                                  pointerEvents: 'none'
                                }} />
                              )}
                              <span style={{
                                fontSize: '48px',
                                marginBottom: '14px',
                                lineHeight: 1,
                                display: 'block',
                                position: 'relative',
                                zIndex: 1
                              }}>{option.icon}</span>
                              <div style={{
                                fontFamily: "'Orbitron', sans-serif",
                                fontSize: '12px',
                                fontWeight: 700,
                                letterSpacing: '1px',
                                color: '#fff',
                                marginBottom: '8px',
                                position: 'relative',
                                zIndex: 1
                              }}>{option.name}</div>
                              <div style={{
                                fontFamily: "'Exo 2', sans-serif",
                                fontSize: '12px',
                                fontWeight: 300,
                                color: 'rgba(255,255,255,0.45)',
                                lineHeight: '1.6',
                                position: 'relative',
                                zIndex: 1
                              }}>{option.desc}</div>
                              <span style={{
                                display: 'inline-block',
                                marginTop: '14px',
                                fontFamily: "'Exo 2', sans-serif",
                                fontSize: '10px',
                                fontWeight: 600,
                                letterSpacing: '2px',
                                textTransform: 'uppercase',
                                padding: '4px 12px',
                                borderRadius: '50px',
                                background: option.color + '40',
                                color: idx === 0 ? 'rgba(150,180,255,0.9)' : 'rgba(220,130,255,0.9)',
                                position: 'relative',
                                zIndex: 1
                              }}>{option.tag}</span>
                            </motion.button>
                          );
                        })}
                      </div>
                    </div>

                    {/* CTA button */}
                    <motion.button
                      type="submit"
                      disabled={loading || teamName.trim().length < 2 || !teamColor}
                      whileTap={{ scale: 0.98 }}
                      whileHover={{
                        scale: !loading && teamName.trim().length >= 2 && teamColor ? 1.02 : 1,
                        filter: !loading && teamName.trim().length >= 2 && teamColor ? 'brightness(1.15)' : 'none',
                        y: !loading && teamName.trim().length >= 2 && teamColor ? -2 : 0
                      }}
                      className="w-full transition-all duration-200 flex items-center justify-center gap-2"
                      style={{
                        fontFamily: "'Orbitron', sans-serif",
                        fontSize: '12px',
                        fontWeight: 700,
                        letterSpacing: '3px',
                        textTransform: 'uppercase',
                        color: '#fff',
                        background: !loading && teamName.trim().length >= 2 && teamColor
                          ? 'linear-gradient(135deg, #093c92 0%, #c026d3 100%)'
                          : 'rgba(255,255,255,0.08)',
                        border: 'none',
                        borderRadius: '14px',
                        padding: '18px 36px',
                        cursor: !loading && teamName.trim().length >= 2 && teamColor ? 'pointer' : 'not-allowed',
                        boxShadow: !loading && teamName.trim().length >= 2 && teamColor
                          ? '0 4px 24px rgba(192,38,211,0.35)'
                          : 'none',
                        whiteSpace: 'nowrap',
                        opacity: !loading && teamName.trim().length >= 2 && teamColor ? 1 : 0.4
                      }}
                    >
                      {loading ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                            className="w-5 h-5 rounded-full"
                            style={{
                              borderWidth: '3px',
                              borderStyle: 'solid',
                              borderColor: 'rgba(255,255,255,0.3)',
                              borderTopColor: 'white',
                            }}
                          />
                          <span>Conectando…</span>
                        </>
                      ) : (
                        'Confirmar Registro'
                      )}
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>

        </div>

        {/* ── Professor access button ── */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="flex justify-center mt-6"
        >
          <button
            className="transition-all duration-200"
            style={{
              fontFamily: "'Exo 2', sans-serif",
              fontSize: '13px',
              fontWeight: 600,
              color: 'rgba(255,255,255,0.55)',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: '12px',
              padding: '13px 24px',
              cursor: 'pointer',
              whiteSpace: 'nowrap'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.09)';
              e.currentTarget.style.color = '#fff';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
              e.currentTarget.style.color = 'rgba(255,255,255,0.55)';
            }}
          >
            Acceso profesores →
          </button>
        </motion.div>
      </motion.div>
      </div>
    </StarfieldBackground>
  );
}
