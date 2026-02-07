import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, Heart, Mail } from 'lucide-react';

const RoseDay = () => {
    // 0: Gift Box, 1: Unboxing, 2: Envelope Arrives, 3: Letter Open
    const [step, setStep] = useState(0);
    const [textIndex, setTextIndex] = useState(0);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [particles, setParticles] = useState([]);
    const containerRef = useRef(null);

    const [startTyping, setStartTyping] = useState(false);

    const message = "Happy Rose Day Dear! 🌹\nSending you this virtual rose to remind you how much you mean to me.\nYour love makes every day brighter and more beautiful.";

    // Mouse Trail Effect
    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePos({ x: e.clientX, y: e.clientY });

            if (Math.random() > 0.8) {
                const newParticle = {
                    id: Date.now(),
                    x: e.clientX,
                    y: e.clientY,
                    emoji: ['🌹', '✨', '💖', '🌸'][Math.floor(Math.random() * 4)]
                };
                setParticles(prev => [...prev.slice(-15), newParticle]);
            }
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    // Cleanup particles
    useEffect(() => {
        const interval = setInterval(() => {
            setParticles(prev => prev.filter(p => Date.now() - p.id < 1000));
        }, 100);
        return () => clearInterval(interval);
    }, []);

    // Delay typing start until card animation (1s) finishes
    useEffect(() => {
        if (step === 3) {
            const timer = setTimeout(() => {
                setStartTyping(true);
            }, 1000); // 1s delay for zoom animation
            return () => clearTimeout(timer);
        } else {
            setStartTyping(false);
            setTextIndex(0);
        }
    }, [step]);

    // Typewriter Effect (Triggers only when Letter is Open & Animation Done)
    useEffect(() => {
        if (startTyping && textIndex < message.length) {
            const timer = setTimeout(() => {
                setTextIndex((prev) => prev + 1);
            }, 50);
            return () => clearTimeout(timer);
        }
    }, [startTyping, textIndex]);

    const handleOpenGift = () => {
        setStep(1);
        setTimeout(() => {
            confetti({
                particleCount: 200,
                spread: 120,
                origin: { y: 0.6 },
                colors: ['#e11d48', '#fb7185', '#fbbf24', '#ffffff']
            });
            setStep(2); // Start Envelope Phase
        }, 800);
    };

    return (
        <div
            ref={containerRef}
            // Background: Sunset Gradient (Orange -> Pink -> Rose)
            className="min-h-screen bg-[linear-gradient(to_bottom,_#fdba74,_#f9a8d4,_#fda4af)] flex flex-col items-center justify-center p-4 overflow-hidden relative font-sans cursor-none transition-colors duration-1000"
        >
            {/* Cinematic Overlay: Soft Glow / Haze */}
            <div className="absolute inset-0 bg-gradient-to-t from-rose-900/20 via-orange-500/10 to-transparent mix-blend-overlay pointer-events-none z-0"></div>
            <div className="absolute inset-0 bg-white/10 backdrop-blur-[1px] pointer-events-none z-0"></div>

            {/* Custom Cursor */}
            <div
                className="fixed w-8 h-8 pointer-events-none z-50 transition-transform duration-75 mix-blend-multiply"
                style={{ left: mousePos.x, top: mousePos.y, transform: 'translate(-50%, -50%)' }}
            >
                <div className="absolute inset-0 bg-rose-500 rounded-full opacity-50 blur-sm animate-ping"></div>
                <div className="absolute inset-2 bg-white rounded-full"></div>
            </div>

            {/* Mouse Trail Particles */}
            {particles.map(p => (
                <div
                    key={p.id}
                    className="fixed pointer-events-none text-xl animate-[fadeOut_1s_ease-out_forwards] z-40"
                    style={{ left: p.x, top: p.y }}
                >
                    {p.emoji}
                </div>
            ))}

            {/* Floating Flower Garden (Background) */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {[...Array(20)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute text-3xl opacity-60 animate-float-slow"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 10}s`,
                            animationDuration: `${10 + Math.random() * 10}s`,
                        }}
                    >
                        {Math.random() > 0.6 ? '🌸' : (Math.random() > 0.3 ? '🌺' : '🍃')}
                    </div>
                ))}
            </div>

            <div className="z-10 text-center w-full max-w-md transition-all duration-500 min-h-[400px] flex items-center justify-center relative">

                {/* Step 0: The Gift Box */}
                {step === 0 && (
                    <div
                        className="flex flex-col items-center cursor-none transform hover:scale-105 transition-transform duration-300 animate-fade-in group"
                        onClick={handleOpenGift}
                    >
                        <h1 className="text-5xl font-bold text-rose-700 mb-12 drop-shadow-lg animate-bounce font-serif tracking-wide">
                            A Surprise for You
                        </h1>
                        <div className="relative animate-wiggle group-hover:rotate-3 transition-transform">
                            {/* Glowing Aura */}
                            <div className="absolute -inset-8 bg-yellow-200 rounded-full blur-2xl opacity-0 group-hover:opacity-60 transition-opacity duration-500 animate-pulse"></div>

                            {/* Lid */}
                            <div className="w-48 h-12 bg-rose-600 rounded-t-xl shadow-2xl relative z-20 mx-auto border-b-4 border-rose-800">
                                <div className="absolute w-full h-3 bg-yellow-400 top-1/2 transform -translate-y-1/2 shadow-sm"></div>
                                <div className="absolute w-10 h-10 bg-yellow-400 rounded-full left-1/2 -top-5 transform -translate-x-1/2 border-2 border-yellow-200"></div>
                            </div>
                            {/* Box Body */}
                            <div className="w-44 h-44 bg-rose-500 mx-auto rounded-b-xl shadow-2xl relative translate-y-[-1px] overflow-hidden">
                                <div className="absolute w-10 h-full bg-yellow-400 left-1/2 transform -translate-x-1/2 shadow-inner"></div>
                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
                            </div>
                        </div>
                        <p className="mt-10 text-rose-900 font-bold text-xl animate-pulse flex items-center gap-2 bg-white/40 px-6 py-2 rounded-full backdrop-blur-md shadow-sm border border-rose-200">
                            <Sparkles className="w-6 h-6 text-yellow-600" /> Tap to Open
                        </p>
                    </div>
                )}

                {/* Step 1: Unboxing Animation */}
                {step === 1 && (
                    <div className="flex flex-col items-center animate-open-envelope">
                        <div className="w-48 h-12 bg-rose-600 rounded-t-xl shadow-lg relative z-20 mx-auto mb-4 animate-[flyOff_1s_ease-out_forwards]"></div>
                        <div className="w-44 h-44 bg-rose-500 mx-auto rounded-b-xl shadow-2xl relative"></div>
                    </div>
                )}

                {/* Step 2 & 3: Envelope and Letter */}
                {(step === 2 || step === 3) && (
                    <div className="relative w-full h-96 flex items-center justify-center animate-[zoomIn_0.5s_ease-out]">

                        {/* Teddy (Behind Envelope) */}
                        <div className={`absolute top-0 transform transition-all duration-1000 z-0 ${step === 3 ? 'opacity-0' : 'translate-y-10 opacity-0'}`}>
                            <div className="text-9xl animate-[bounce_3s_infinite] drop-shadow-xl">🧸</div>
                        </div>

                        {/* Envelope Container */}
                        <div
                            className={`relative w-96 h-64 transition-all duration-1000 flex justify-center items-end z-10 ${step === 2 ? 'bg-rose-500 shadow-2xl hover:scale-105 animate-bounce cursor-pointer' : ''} ${step === 3 ? 'bg-transparent shadow-none' : 'bg-rose-500 shadow-2xl cursor-pointer'}`}
                            onClick={() => step === 2 && setStep(3)}
                        >
                            {/* Envelope Flap */}
                            <div
                                className={`absolute top-0 w-0 h-0 border-l-[192px] border-l-transparent border-r-[192px] border-r-transparent border-t-[130px] border-t-rose-600 origin-top transition-all duration-700 z-30 drop-shadow-md ${step === 3 ? 'opacity-0 scale-0' : ''}`}
                                style={{ transformStyle: 'preserve-3d', transformOrigin: 'top' }}
                            ></div>

                            {/* Letter Card */}
                            <div
                                className={`absolute bg-white w-80 h-auto min-h-72 p-8 shadow-2xl rounded-lg transition-all duration-1000 ease-in-out z-20 ${step === 3 ? 'translate-y-[-20px] scale-125' : 'translate-y-0 scale-100'}`}
                            >
                                <div className="h-full border-4 border-rose-200 border-double rounded p-4 relative flex flex-col items-center">
                                    {step === 3 ? (
                                        <div className="text-left font-serif text-rose-900 leading-relaxed w-full">
                                            <p className="text-lg font-medium leading-relaxed drop-shadow-sm">
                                                {message.slice(0, textIndex)}
                                                <span className="animate-pulse text-rose-500">|</span>
                                            </p>
                                        </div>
                                    ) : (
                                        <div className="flex flex-col items-center justify-center text-rose-300 gap-2 h-full">
                                            <Mail className="w-16 h-16 opacity-50" />
                                            <span className="text-sm font-semibold tracking-widest uppercase opacity-70">A Letter for You</span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Envelope Front (Pocket) */}
                            <div className={`absolute bottom-0 w-0 h-0 border-l-[192px] border-l-transparent border-r-[192px] border-r-transparent border-b-[130px] border-b-rose-700 z-30 pointer-events-none drop-shadow-sm transition-all duration-1000 ${step === 3 ? 'opacity-0 translate-y-20' : ''}`}></div>
                            <div className={`absolute bottom-0 w-96 h-32 bg-rose-700 clip-triangle z-20 opacity-90 transition-all duration-1000 ${step === 3 ? 'opacity-0 translate-y-20' : 'opacity-90'}`}></div>

                            {/* Sticker */}
                            {step === 2 && (
                                <div className="absolute top-24 z-40 bg-yellow-400 w-12 h-12 rounded-full flex items-center justify-center shadow-lg animate-pulse border-2 border-yellow-200">
                                    <Heart className="w-6 h-6 text-rose-600 fill-current" />
                                </div>
                            )}

                        </div>

                        {/* Next Button */}
                        {step === 3 && startTyping && (
                            <div className="absolute -bottom-24 flex gap-4 animate-[fadeIn_1s_ease-in_2s_forwards] opacity-0">
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setStep(4);
                                    }}
                                    className="text-white font-bold text-lg bg-rose-600 px-8 py-3 rounded-full shadow-lg hover:bg-rose-700 hover:scale-105 transition-all flex items-center gap-2"
                                >
                                    Begin Story <span className="text-xl">➡️</span>
                                </button>
                            </div>
                        )}
                    </div>
                )}

                {/* Step 4: User Selected Image (Proposal Scene) */}
                {step === 4 && (
                    // Container
                    <div className="relative w-full h-[36rem] flex items-center justify-center animate-[zoomIn_1s_ease-out_forwards]">

                        {/* Main Image with Frame */}
                        <div className="relative z-10 p-2 bg-white rounded-lg shadow-2xl rotate-1 animate-[float-slow_6s_ease-in-out_infinite]">
                            <img
                                src="/proposal_image.jpg"
                                alt="Romantic Proposal"
                                className="w-[28rem] h-auto rounded-md object-cover border-4 border-rose-100"
                            />
                            {/* Tape effect */}
                            <div className="absolute -top-4 left-1/2 -trnsalate-x-1/2 w-32 h-8 bg-white/40 rotate-[-2deg] shadow-sm backdrop-blur-sm"></div>
                        </div>

                        {/* Heart & Cracker Boom Explosion - Still Overlaying */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 animate-[scaleUp_0.5s_ease-out_1s_forwards] opacity-0 flex flex-col items-center z-50 pointer-events-none">
                            <Heart className="w-40 h-40 fill-rose-500 text-rose-600 drop-shadow-2xl animate-pulse" />
                            <span className="text-7xl font-bold text-yellow-500 animate-[ping_1s_ease-in-out_infinite] absolute top-14 drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)]">💥 BOOM! 💥</span>
                        </div>

                        {/* Helper to trigger fireworks */}
                        <FireworksTrigger />

                        {/* Final Message */}
                        <div className="absolute -bottom-24 w-full text-center opacity-0 animate-[fadeIn_1.5s_ease-in_2s_forwards] z-30">
                            <button
                                onClick={() => {
                                    setStep(0);
                                    setStartTyping(false);
                                    setTextIndex(0);
                                    window.location.reload();
                                }}
                                className="text-white bg-rose-600 hover:bg-rose-700 px-8 py-3 rounded-full font-semibold shadow-xl transition-all hover:scale-105 border-2 border-white/50"
                            >
                                Replay Moment ↻
                            </button>
                        </div>
                    </div>
                )}
            </div>

            <style>{`
                .clip-triangle {
                    clip-path: polygon(0 0, 50% 50%, 100% 0, 100% 100%, 0 100%);
                }
                .rotate-x-180 {
                    transform: rotateX(180deg);
                }
                @keyframes fadeOut {
                    to { opacity: 0; }
                }
                @keyframes fadeIn {
                    to { opacity: 1; }
                }
                @keyframes flyOff {
                    to { transform: translate(100px, -200px) rotate(45deg); opacity: 0; }
                }
                @keyframes zoomIn {
                    from { transform: scale(0); opacity: 0; }
                    to { transform: scale(1); opacity: 1; }
                }
                @keyframes scaleUp {
                    0% { transform: translate(-50%, 0) scale(0); opacity: 0; }
                    80% { transform: translate(-50%, 0) scale(1.5); opacity: 1; }
                    100% { transform: translate(-50%, 0) scale(1); opacity: 1; }
                }
                @keyframes float-slow {
                    0%, 100% { transform: translateY(0px) rotate(1deg); }
                    50% { transform: translateY(-10px) rotate(-1deg); }
                }
            `}</style>
        </div>
    );
};

// Component to trigger fireworks on mount
const FireworksTrigger = () => {
    useEffect(() => {
        const timer = setTimeout(() => {
            // 1s -> BOOM! (Quick sync with image appear)
            confetti({
                particleCount: 300,
                spread: 180,
                origin: { y: 0.5 },
                colors: ['#FFD700', '#FF0000', '#FFFFFF', '#FF69B4', '#FFA500'],
                zIndex: 1000,
                scalar: 1.5,
                shapes: ['star']
            });

            // More fireworks following
            setTimeout(() => {
                confetti({
                    particleCount: 200,
                    spread: 200,
                    origin: { x: 0.1, y: 0.5 },
                    colors: ['#FFD700', '#FF0000', '#f472b6'],
                    zIndex: 1000,
                });
                confetti({
                    particleCount: 200,
                    spread: 200,
                    origin: { x: 0.9, y: 0.5 },
                    colors: ['#FFD700', '#FF0000', '#f472b6'],
                    zIndex: 1000,
                });
            }, 500);

            // Grand Finale
            setTimeout(() => {
                const end = Date.now() + 2000;
                (function frame() {
                    confetti({
                        particleCount: 50,
                        angle: 60,
                        spread: 55,
                        origin: { x: 0 },
                        colors: ['#FF0000', '#FFFFFF', '#fcd34d']
                    });
                    confetti({
                        particleCount: 50,
                        angle: 120,
                        spread: 55,
                        origin: { x: 1 },
                        colors: ['#FF0000', '#FFFFFF', '#fcd34d']
                    });

                    if (Date.now() < end) {
                        requestAnimationFrame(frame);
                    }
                }());
            }, 1000);

        }, 1000); // 1s delay

        return () => clearTimeout(timer);
    }, []);
    return null;
};

export default RoseDay;
