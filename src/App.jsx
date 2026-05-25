import { useReducer, useRef, useCallback, useEffect } from 'react';
import Card from './Card';
import { shuffleDeck, getPositionMeaning } from './data';
import { sounds } from './sounds';

// ============================================================
// State machine
// ============================================================
const initialState = {
  phase: 'welcome',       // welcome | shuffling | cutting | question | spreading | revealing | interpretation
  deck: [],
  drawnCards: [null, null, null],
  reversed: [false, false, false],
  question: '',
  soundEnabled: true,
  revealCount: 0,
  shuffleStage: 0,        // 0=start, 1=mid, 2=done
};

function reducer(state, action) {
  switch (action.type) {
    case 'START_READING': {
      const deck = shuffleDeck();
      return { ...state, phase: 'shuffling', deck, drawnCards: [null, null, null], reversed: [false, false, false], revealCount: 0, shuffleStage: 0 };
    }
    case 'SHUFFLE_PROGRESS':
      return { ...state, shuffleStage: action.payload };
    case 'SHUFFLE_DONE':
      return { ...state, phase: 'cutting' };
    case 'CUT_DONE':
      return { ...state, phase: 'question' };
    case 'SUBMIT_QUESTION': {
      const newDeck = [...state.deck];
      const cards = [newDeck.shift(), newDeck.shift(), newDeck.shift()];
      const revs = cards.map(() => Math.random() < 0.5);
      return { ...state, phase: 'spreading', deck: newDeck, drawnCards: cards, reversed: revs, question: action.payload };
    }
    case 'START_REVEAL':
      return { ...state, phase: 'revealing', revealCount: 0 };
    case 'REVEAL_CARD':
      return { ...state, revealCount: action.payload };
    case 'REVEAL_DONE':
      return { ...state, phase: 'interpretation' };
    case 'RESTART':
      return { ...initialState, soundEnabled: state.soundEnabled };
    case 'TOGGLE_SOUND': {
      const newVal = !state.soundEnabled;
      sounds.setEnabled(newVal);
      return { ...state, soundEnabled: newVal };
    }
    default:
      return state;
  }
}

// ============================================================
// App
// ============================================================
export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const questionRef = useRef(null);
  const audioStarted = useRef(false);

  const initAudio = useCallback(() => {
    if (!audioStarted.current) {
      audioStarted.current = true;
      sounds._ensureContext();
    }
  }, []);

  // Auto-advance shuffle animation
  useEffect(() => {
    if (state.phase === 'shuffling') {
      sounds.playShuffle();
      const t1 = setTimeout(() => dispatch({ type: 'SHUFFLE_PROGRESS', payload: 1 }), 1200);
      const t2 = setTimeout(() => dispatch({ type: 'SHUFFLE_PROGRESS', payload: 2 }), 2500);
      const t3 = setTimeout(() => dispatch({ type: 'SHUFFLE_DONE' }), 3800);
      return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
    }
  }, [state.phase]);

  // Auto-advance cut animation
  useEffect(() => {
    if (state.phase === 'cutting') {
      sounds.playCut();
      const t = setTimeout(() => dispatch({ type: 'CUT_DONE' }), 2500);
      return () => clearTimeout(t);
    }
  }, [state.phase]);

  // Spread cards animation
  useEffect(() => {
    if (state.phase === 'spreading') {
      const t = setTimeout(() => {
        sounds.playWhisper();
      }, 600);
      return () => clearTimeout(t);
    }
  }, [state.phase]);

  // Start interpretation ambient
  useEffect(() => {
    if (state.phase === 'interpretation') {
      sounds.startAmbient();
      return () => sounds.stopAmbient();
    }
  }, [state.phase]);

  const handleStart = () => {
    initAudio();
    sounds.playBell(0);
    dispatch({ type: 'START_READING' });
  };

  const handleSubmitQuestion = () => {
    const q = questionRef.current?.value?.trim() || '';
    dispatch({ type: 'SUBMIT_QUESTION', payload: q });
  };

  const handleReveal = () => {
    const next = state.revealCount + 1;
    sounds.playFlip();
    const bellDelay = state.revealCount === 0 ? 0.3 : state.revealCount === 1 ? 0.1 : 0;
    setTimeout(() => sounds.playBell(bellDelay), 200);
    if (next >= 3) {
      dispatch({ type: 'REVEAL_CARD', payload: next });
      setTimeout(() => dispatch({ type: 'REVEAL_DONE' }), 800);
    } else {
      dispatch({ type: 'REVEAL_CARD', payload: next });
    }
  };

  const handleRestart = () => {
    dispatch({ type: 'RESTART' });
  };

  return (
    <div className={`app phase-${state.phase}`}>
      {/* Ambient particles */}
      <div className="particles">
        {Array.from({ length: 20 }, (_, i) => (
          <div key={i} className="particle" style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 15}s`,
            animationDuration: `${8 + Math.random() * 12}s`,
            opacity: 0.1 + Math.random() * 0.3,
          }} />
        ))}
      </div>

      {/* Mist overlay */}
      <div className="mist" />
      <div className="mist mist-2" />

      {/* Sound toggle */}
      <button className="sound-toggle" onClick={() => dispatch({ type: 'TOGGLE_SOUND' })} title={state.soundEnabled ? '关闭音效' : '开启音效'}>
        {state.soundEnabled ? '🔮' : '🔇'}
      </button>

      <div className="container">
        {/* ===== WELCOME ===== */}
        {state.phase === 'welcome' && (
          <div className="phase phase-welcome">
            <div className="welcome-content">
              <div className="welcome-star animate-pulse">
                <svg viewBox="0 0 80 80" className="welcome-pentagram">
                  <polygon points="40,5 52,30 80,35 60,50 65,78 40,62 15,78 20,50 0,35 28,30"
                    fill="none" stroke="#8b0000" strokeWidth="1.2" opacity="0.8" />
                  <polygon points="40,5 52,30 80,35 60,50 65,78 40,62 15,78 20,50 0,35 28,30"
                    fill="#8b0000" opacity="0.08" />
                  <circle cx="40" cy="42" r="8" fill="none" stroke="#b8860b" strokeWidth="0.8" opacity="0.6" />
                  <circle cx="40" cy="42" r="3" fill="#b8860b" opacity="0.4" />
                </svg>
              </div>
              <h1 className="title">GOTHIC TAROT</h1>
              <p className="subtitle">哥特塔罗</p>
              <p className="tagline">
                穿越黑暗的面纱<br />揭示命运的低语
              </p>
              <button className="btn btn-primary" onClick={handleStart}>
                ✦ 开始占卜 ✦
              </button>
            </div>
          </div>
        )}

        {/* ===== SHUFFLING ===== */}
        {state.phase === 'shuffling' && (
          <div className="phase phase-shuffling">
            <p className="phase-title">洗牌中...</p>
            <p className="phase-desc">命运正在交织</p>
            <div className={`shuffle-area stage-${state.shuffleStage}`}>
              {/* Left pile */}
              <div className="shuffle-pile shuffle-left">
                {Array.from({ length: 6 }, (_, i) => (
                  <div key={i} className="mini-card" style={{ animationDelay: `${i * 0.1}s` }}>
                    <div className="mini-card-inner" />
                  </div>
                ))}
              </div>
              {/* Right pile */}
              <div className="shuffle-pile shuffle-right">
                {Array.from({ length: 6 }, (_, i) => (
                  <div key={i} className="mini-card" style={{ animationDelay: `${i * 0.1 + 0.3}s` }}>
                    <div className="mini-card-inner" />
                  </div>
                ))}
              </div>
              {/* Merged pile */}
              <div className="shuffle-pile shuffle-merged">
                {Array.from({ length: 8 }, (_, i) => (
                  <div key={i} className="mini-card mini-card-merged" style={{ animationDelay: `${i * 0.08}s` }}>
                    <div className="mini-card-inner" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ===== CUTTING ===== */}
        {state.phase === 'cutting' && (
          <div className="phase phase-cutting">
            <p className="phase-title">切牌中...</p>
            <p className="phase-desc">分离·重组·凝聚</p>
            <div className="cut-area">
              <div className="cut-pile cut-pile-left">
                {Array.from({ length: 4 }, (_, i) => (
                  <div key={i} className="mini-card" style={{ animationDelay: `${i * 0.15}s` }}>
                    <div className="mini-card-inner" />
                  </div>
                ))}
              </div>
              <div className="cut-pile cut-pile-center">
                {Array.from({ length: 4 }, (_, i) => (
                  <div key={i} className="mini-card" style={{ animationDelay: `${i * 0.15 + 0.2}s` }}>
                    <div className="mini-card-inner" />
                  </div>
                ))}
              </div>
              <div className="cut-pile cut-pile-right">
                {Array.from({ length: 4 }, (_, i) => (
                  <div key={i} className="mini-card" style={{ animationDelay: `${i * 0.15 + 0.4}s` }}>
                    <div className="mini-card-inner" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ===== QUESTION ===== */}
        {state.phase === 'question' && (
          <div className="phase phase-question">
            <p className="phase-title">请说出你的疑问</p>
            <p className="phase-desc">在心中默念你的问题，然后写在下方</p>
            <div className="question-area">
              <textarea
                ref={questionRef}
                className="question-input"
                placeholder="写下你想问的事情..."
                rows={3}
                maxLength={200}
                autoFocus
                onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSubmitQuestion(); } }}
              />
              <button className="btn btn-primary" onClick={handleSubmitQuestion}>
                抽牌 ✦
              </button>
            </div>
          </div>
        )}

        {/* ===== SPREADING ===== */}
        {state.phase === 'spreading' && (
          <div className="phase phase-spreading">
            <p className="phase-title">抽取命运之牌</p>
            <div className="spread-area">
              {state.drawnCards.map((card, i) => (
                <div key={i} className={`spread-position spread-pos-${i}`}>
                  <p className="position-label">{['过去', '现在', '未来'][i]}</p>
                  <Card
                    card={card}
                    flipped={false}
                    reversed={false}
                    style={{ animationDelay: `${i * 0.3}s` }}
                  />
                  <p className="position-sub">{['Past', 'Present', 'Future'][i]}</p>
                </div>
              ))}
            </div>
            <button className="btn btn-primary" onClick={() => dispatch({ type: 'START_REVEAL' })}>
              揭示命运 ✦
            </button>
          </div>
        )}

        {/* ===== REVEALING ===== */}
        {state.phase === 'revealing' && (
          <div className="phase phase-revealing">
            <p className="phase-title">
              {state.revealCount < 3 ? `揭开第 ${state.revealCount + 1} 张牌` : '命运已揭示'}
            </p>
            <div className="spread-area">
              {state.drawnCards.map((card, i) => (
                <div key={i} className={`spread-position spread-pos-${i}`}>
                  <p className="position-label">{['过去', '现在', '未来'][i]}</p>
                  <Card
                    card={card}
                    flipped={i < state.revealCount}
                    reversed={state.reversed[i]}
                    onClick={() => i === state.revealCount ? handleReveal() : null}
                    style={i === state.revealCount ? { cursor: 'pointer' } : {}}
                  />
                  {i < state.revealCount && (
                    <p className={`reversed-tag ${state.reversed[i] ? 'rev' : 'up'}`}>
                      {state.reversed[i] ? '逆位' : '正位'}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===== INTERPRETATION ===== */}
        {state.phase === 'interpretation' && (
          <div className="phase phase-interpretation">
            <p className="phase-title">命运的解读</p>
            {state.question && <p className="question-display">你问的是：{state.question}</p>}
            <div className="interpretation-area">
              {state.drawnCards.map((card, i) => {
                const pos = getPositionMeaning(i);
                const isRev = state.reversed[i];
                const meaning = isRev ? card.meaningReversed : card.meaningUpright;
                return (
                  <div key={i} className={`interp-card ${isRev ? 'interp-reversed' : ''}`}>
                    <div className="interp-card-header">
                      <span className={`interp-pos-tag ${['past', 'present', 'future'][i]}`}>
                        {pos.label}
                      </span>
                      <span className={`reversed-tag ${isRev ? 'rev' : 'up'}`}>
                        {isRev ? '逆位' : '正位'}
                      </span>
                    </div>
                    <div className="interp-card-display">
                      <Card card={card} flipped={true} reversed={isRev} />
                    </div>
                    <h3 className="interp-card-name">{card.nameZh}</h3>
                    <p className="interp-card-name-en">{card.nameEn}</p>
                    <p className="interp-pos-meaning">{pos.description}</p>
                    <div className="interp-meaning">
                      <p className="interp-meaning-label">{isRev ? '逆位含义' : '正位含义'}</p>
                      <p className="interp-meaning-text">{meaning}</p>
                    </div>
                    <p className="interp-keywords">
                      {card.keywordsZh}
                    </p>
                  </div>
                );
              })}
            </div>
            <button className="btn btn-primary" onClick={handleRestart}>
              重新占卜 ✦
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
