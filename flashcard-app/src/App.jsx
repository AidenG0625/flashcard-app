import { useState, useEffect } from 'react'
import './App.css'

const SHEET_URL = "https://script.google.com/macros/s/AKfycbxHnojDd44VT98TJj5ccnWA0sbKA9hpOKoPUziEJ4tcIhTdyQHDJkNtuIs2uKPAUP0Mag/exec"

export default function App() {
  const [flashcards, setFlashCards] = useState([]);
  const [current, setCurrent] = useState(0);
  const [showAnswer, setShowAnswers] = useState(false);
  const [flipping, setFlipping] = useState(false);

  useEffect(() => {
    fetch(SHEET_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (!data.cards) throw new Error("No 'cards' field in response");
        const formatted = data.cards.map((row, index) => ({
          id: row.id || `card-${index + 1}`,
          front: row.front,
          back: row.back,
        }));
        setFlashCards(formatted);
      })
      .catch((err) => {
        console.error("Error fetching flashcards:", err);
      });
  }, []);

  const card = flashcards[current];

  const handleFlip = () => {
    setFlipping(true);
    setTimeout(() => {
      setShowAnswers((prev) => !prev);
      setFlipping(false);
    }, 150);
  };

  const next = () => {
    setShowAnswers(false);
    setCurrent((prev) => (prev + 1) % flashcards.length);
  };

  const previous = () => {
    setShowAnswers(false);
    setCurrent((prev) => (prev - 1 + flashcards.length) % flashcards.length);
  };

  return (
    <div className="min-h-screen bg-stone-950 flex flex-col items-center justify-center p-6 relative overflow-hidden"
      style={{
        backgroundImage: `
          repeating-linear-gradient(0deg, transparent, transparent 60px, rgba(120,90,40,0.07) 60px, rgba(120,90,40,0.07) 61px),
          repeating-linear-gradient(90deg, transparent, transparent 60px, rgba(120,90,40,0.07) 60px, rgba(120,90,40,0.07) 61px)
        `,
      }}
    >
      {/* Vignette overlay */}
      <div className="pointer-events-none fixed inset-0 z-0"
        style={{ background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.85) 100%)' }}
      />

      {/* Atmospheric fog/glow */}
      <div className="pointer-events-none fixed inset-0 z-0 opacity-30"
        style={{ background: 'radial-gradient(ellipse at 50% 80%, rgba(180,120,30,0.18) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 w-full max-w-xl flex flex-col items-center gap-8">

        {/* Header */}
        <div className="text-center">
          <p className="text-amber-600/70 tracking-[0.35em] uppercase text-xs font-mono mb-2">
            W.C.K.D. TRAINING PROTOCOL
          </p>
          <h1
            className="text-5xl font-black uppercase tracking-widest text-amber-100 drop-shadow-lg"
            style={{
              fontFamily: "'Oswald', 'Impact', sans-serif",
              textShadow: '0 0 40px rgba(200,140,20,0.4), 2px 2px 0 rgba(0,0,0,0.8)',
              letterSpacing: '0.15em',
            }}
          >
            THE MAZE
          </h1>
          <h2
            className="text-lg font-bold uppercase tracking-[0.5em] text-amber-700 mt-1"
            style={{ fontFamily: "'Oswald', sans-serif" }}
          >
            FLASHCARDS
          </h2>

          {/* Decorative divider */}
          <div className="flex items-center gap-3 mt-3 justify-center">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-amber-700/60" />
            <div className="w-1.5 h-1.5 rounded-full bg-amber-600" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-amber-700/60" />
          </div>
        </div>

        {/* Card Counter */}
        {flashcards.length > 0 && (
          <p className="text-amber-700/80 font-mono text-xs tracking-widest uppercase">
            Shank {current + 1} of {flashcards.length}
          </p>
        )}

        {/* Flashcard */}
        <div
          onClick={handleFlip}
          className="w-full cursor-pointer select-none group"
          style={{ perspective: '1000px' }}
        >
          <div
            className="relative w-full rounded-sm border border-amber-900/60 shadow-2xl transition-all duration-300"
            style={{
              minHeight: '240px',
              background: 'linear-gradient(135deg, #1c1408 0%, #110e06 50%, #1a1205 100%)',
              boxShadow: '0 0 60px rgba(0,0,0,0.8), inset 0 1px 0 rgba(200,140,20,0.1), 0 0 20px rgba(150,100,10,0.1)',
              transform: flipping ? 'rotateY(90deg)' : 'rotateY(0deg)',
              transition: 'transform 0.15s ease-in-out',
            }}
          >
            {/* Corner decorations */}
            <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-amber-800/50 rounded-tl-sm" />
            <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-amber-800/50 rounded-tr-sm" />
            <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-amber-800/50 rounded-bl-sm" />
            <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-amber-800/50 rounded-br-sm" />

            {/* Grime texture lines */}
            <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden rounded-sm"
              style={{
                backgroundImage: 'repeating-linear-gradient(180deg, transparent, transparent 8px, rgba(255,200,80,0.05) 8px, rgba(255,200,80,0.05) 9px)',
              }}
            />

            {/* Card label badge */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-0.5 bg-stone-950 border border-amber-800/50">
              <span
                className="text-amber-700 text-xs tracking-[0.3em] uppercase font-bold"
                style={{ fontFamily: "'Oswald', sans-serif" }}
              >
                {showAnswer ? '▶ ANSWER' : '▶ QUESTION'}
              </span>
            </div>

            {card ? (
              <div className="flex flex-col items-center justify-center px-10 py-14 gap-6 text-center min-h-[240px]">
                <p
                  className="text-amber-100/90 text-xl leading-relaxed font-medium"
                  style={{
                    fontFamily: "'Oswald', 'Georgia', serif",
                    textShadow: '0 1px 8px rgba(200,140,20,0.2)',
                  }}
                >
                  {showAnswer ? card.back : card.front}
                </p>
                <p className="text-amber-800/60 text-xs tracking-widest uppercase font-mono mt-2">
                  {showAnswer ? '— tap to hide —' : '— tap to reveal —'}
                </p>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center min-h-[240px] gap-3">
                <div className="w-8 h-8 border-2 border-amber-800/30 border-t-amber-600 rounded-full animate-spin" />
                <p className="text-amber-700/60 text-sm font-mono tracking-widest uppercase animate-pulse">
                  Entering the Maze...
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex gap-4 w-full">
          {[
            { label: '← Backtrack', action: previous },
            { label: 'Advance →', action: next },
          ].map(({ label, action }) => (
            <button
              key={label}
              onClick={action}
              className="flex-1 py-3 px-4 uppercase font-bold tracking-widest text-sm relative overflow-hidden group transition-all duration-200"
              style={{
                fontFamily: "'Oswald', sans-serif",
                background: 'linear-gradient(135deg, #2a1f08, #1a1205)',
                border: '1px solid rgba(180,110,20,0.4)',
                color: 'rgba(220,170,60,0.85)',
                boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
                letterSpacing: '0.12em',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'linear-gradient(135deg, #3d2c0a, #2a1f08)';
                e.currentTarget.style.borderColor = 'rgba(220,150,30,0.7)';
                e.currentTarget.style.color = 'rgba(255,210,80,1)';
                e.currentTarget.style.boxShadow = '0 0 20px rgba(180,110,10,0.3), 0 4px 20px rgba(0,0,0,0.5)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'linear-gradient(135deg, #2a1f08, #1a1205)';
                e.currentTarget.style.borderColor = 'rgba(180,110,20,0.4)';
                e.currentTarget.style.color = 'rgba(220,170,60,0.85)';
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.5)';
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Footer */}
        <p className="text-stone-700 text-xs font-mono tracking-widest uppercase mt-2">
          "Survive the Maze. Remember everything."
        </p>
      </div>
    </div>
  );
}