import { useEffect, useMemo, useRef, useState } from 'react';
import './App.css';

const TOTAL_OVERS = 2;
const BALLS_PER_OVER = 6;
const TOTAL_BALLS = TOTAL_OVERS * BALLS_PER_OVER;
const MAX_WICKETS = 2;
const BOWLING_DURATION_MS = 900;

const STYLES = {
  aggressive: {
    label: 'Aggressive',
    distribution: [
      { outcome: 'W', label: 'Wicket', probability: 0.4, color: '#dc2626' },
      { outcome: 0, label: '0', probability: 0.1, color: '#334155' },
      { outcome: 1, label: '1', probability: 0.1, color: '#2563eb' },
      { outcome: 2, label: '2', probability: 0.1, color: '#0891b2' },
      { outcome: 3, label: '3', probability: 0.05, color: '#14b8a6' },
      { outcome: 4, label: '4', probability: 0.1, color: '#22c55e' },
      { outcome: 6, label: '6', probability: 0.15, color: '#a855f7' },
    ],
  },
  defensive: {
    label: 'Defensive',
    distribution: [
      { outcome: 'W', label: 'Wicket', probability: 0.15, color: '#ef4444' },
      { outcome: 0, label: '0', probability: 0.25, color: '#334155' },
      { outcome: 1, label: '1', probability: 0.25, color: '#2563eb' },
      { outcome: 2, label: '2', probability: 0.15, color: '#0891b2' },
      { outcome: 3, label: '3', probability: 0.08, color: '#14b8a6' },
      { outcome: 4, label: '4', probability: 0.08, color: '#22c55e' },
      { outcome: 6, label: '6', probability: 0.04, color: '#a855f7' },
    ],
  },
};

const COMMENTARY = {
  W: [
    'Clean bowled! The stumps are shattered.',
    'Huge swing and a miss. That is out!',
    'Edge taken! The batter has to walk back.',
  ],
  0: [
    'Solid defense, no run this ball.',
    'Straight to the fielder, dot ball.',
    'Good line from the bowler. No score.',
  ],
  1: [
    'Quick single taken comfortably.',
    'Soft hands and they steal one run.',
    'Neat placement for a single.',
  ],
  2: [
    'Driven into the gap for two runs.',
    'Excellent running between the wickets, two added.',
    'They come back for the second with ease.',
  ],
  3: [
    'Lovely timing! They sprint through for three.',
    'Placed perfectly and that is three runs.',
    'Great running effort gives them three.',
  ],
  4: [
    'Cracked away! That races to the boundary for four.',
    'Brilliant shot, four runs!',
    'Pure timing and placement, that is a boundary.',
  ],
  6: [
    'Massive hit! That is out of the park for six.',
    'What a strike! Maximum runs.',
    'Launches it deep into the stands. Six!',
  ],
};

function toOvers(ballCount) {
  return `${Math.floor(ballCount / BALLS_PER_OVER)}.${ballCount % BALLS_PER_OVER}`;
}

function buildSegments(distribution) {
  let cursor = 0;
  return distribution.map((item) => {
    const start = cursor;
    const end = cursor + item.probability;
    cursor = end;
    return { ...item, start, end };
  });
}

function isValidDistribution(distribution) {
  const sum = distribution.reduce((acc, item) => acc + item.probability, 0);
  return Math.abs(sum - 1) < 1e-9;
}

function getOutcomeFromSlider(segments, sliderValue) {
  const clamped = Math.max(0, Math.min(0.999999, sliderValue));
  return segments.find((segment) => clamped >= segment.start && clamped < segment.end) ?? segments.at(-1);
}

function randomCommentary(outcome) {
  const bucket = COMMENTARY[outcome] ?? ['Ball completed.'];
  return bucket[Math.floor(Math.random() * bucket.length)];
}

export default function App() {
  const [styleKey, setStyleKey] = useState('aggressive');
  const [runs, setRuns] = useState(0);
  const [wickets, setWickets] = useState(0);
  const [ballsPlayed, setBallsPlayed] = useState(0);
  const [lastOutcome, setLastOutcome] = useState('—');
  const [commentary, setCommentary] = useState('Select a batting style and press Play Shot.');
  const [isBallInMotion, setIsBallInMotion] = useState(false);
  const [isBatSwinging, setIsBatSwinging] = useState(false);
  const [sliderPosition, setSliderPosition] = useState(0);

  const sliderRef = useRef(0);
  const animationFrameRef = useRef(null);
  const ballTimerRef = useRef(null);

  const segments = useMemo(() => buildSegments(STYLES[styleKey].distribution), [styleKey]);

  const gameOver = ballsPlayed >= TOTAL_BALLS || wickets >= MAX_WICKETS;
  const ballsRemaining = Math.max(0, TOTAL_BALLS - ballsPlayed);

  useEffect(() => {
    sliderRef.current = sliderPosition;
  }, [sliderPosition]);

  useEffect(() => {
    let lastTs = performance.now();
    const speedPerSecond = 0.35;

    const tick = (ts) => {
      const dt = (ts - lastTs) / 1000;
      lastTs = ts;
      setSliderPosition((prev) => {
        const next = (prev + dt * speedPerSecond) % 1;
        sliderRef.current = next;
        return next;
      });
      animationFrameRef.current = requestAnimationFrame(tick);
    };

    animationFrameRef.current = requestAnimationFrame(tick);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (gameOver && isBallInMotion) {
      setIsBallInMotion(false);
    }
  }, [gameOver, isBallInMotion]);

  useEffect(() => {
    const valid = Object.values(STYLES).every(({ distribution }) => isValidDistribution(distribution));
    if (!valid) {
      setCommentary('Configuration error: probability totals must equal 1.');
    }
  }, []);

  useEffect(
    () => () => {
      if (ballTimerRef.current) {
        clearTimeout(ballTimerRef.current);
      }
    },
    []
  );

  const onPlayShot = () => {
    if (isBallInMotion || gameOver) {
      return;
    }

    const selectedSegment = getOutcomeFromSlider(segments, sliderRef.current);
    const selectedOutcome = selectedSegment.outcome;

    setIsBallInMotion(true);
    setIsBatSwinging(true);

    setTimeout(() => {
      setIsBatSwinging(false);
    }, 300);

    ballTimerRef.current = setTimeout(() => {
      setBallsPlayed((prev) => prev + 1);
      setLastOutcome(selectedOutcome);

      if (selectedOutcome === 'W') {
        setWickets((prev) => prev + 1);
      } else {
        setRuns((prev) => prev + Number(selectedOutcome));
      }

      setCommentary(randomCommentary(selectedOutcome));
      setIsBallInMotion(false);
    }, BOWLING_DURATION_MS);
  };

  const onRestart = () => {
    if (ballTimerRef.current) {
      clearTimeout(ballTimerRef.current);
    }
    setRuns(0);
    setWickets(0);
    setBallsPlayed(0);
    setStyleKey('aggressive');
    setLastOutcome('—');
    setCommentary('Match restarted. Press Play Shot to continue.');
    setIsBallInMotion(false);
    setIsBatSwinging(false);
  };

  const style = STYLES[styleKey];

  return (
    <main className="app-shell">
      <h1>Assignment #02 - 2D Cricket Web Application</h1>

      <section className="scoreboard" aria-label="Scoreboard">
        <div className="score-card">
          <span className="label">Runs</span>
          <strong>{runs}</strong>
        </div>
        <div className="score-card">
          <span className="label">Wickets</span>
          <strong>
            {wickets}/{MAX_WICKETS}
          </strong>
        </div>
        <div className="score-card">
          <span className="label">Overs</span>
          <strong>
            {toOvers(ballsPlayed)} / {TOTAL_OVERS}.0
          </strong>
        </div>
        <div className="score-card">
          <span className="label">Balls Left</span>
          <strong>{ballsRemaining}</strong>
        </div>
      </section>

      <section className="ground" aria-label="2D Cricket Ground">
        <div className="pitch">
          <div className={`ball ${isBallInMotion ? 'moving' : ''}`} aria-label="Ball" />
          <div className={`batsman ${isBatSwinging ? 'swing' : ''}`} aria-label="Batsman">
            🏏
          </div>
          <div className="stumps" aria-hidden="true">
            |||
          </div>
        </div>
      </section>

      <section className="controls" aria-label="Batting Controls">
        <div className="style-buttons" role="radiogroup" aria-label="Batting Style Selection">
          {Object.entries(STYLES).map(([key, value]) => (
            <button
              key={key}
              type="button"
              className={key === styleKey ? 'active' : ''}
              onClick={() => setStyleKey(key)}
              disabled={isBallInMotion}
            >
              {value.label}
            </button>
          ))}
        </div>

        <div className="power-bar-wrap">
          <header>
            <h2>{style.label} Power Bar</h2>
            <p>Slider position decides outcome (no random shot selection).</p>
          </header>

          <div className="power-bar" role="img" aria-label="Probability based power bar">
            {segments.map((segment) => (
              <div
                key={`${styleKey}-${segment.label}`}
                className="segment"
                style={{ width: `${segment.probability * 100}%`, backgroundColor: segment.color }}
                title={`${segment.label}: ${(segment.probability * 100).toFixed(0)}%`}
              >
                <span>{segment.label}</span>
              </div>
            ))}
            <div className="slider" style={{ left: `${sliderPosition * 100}%` }} aria-hidden="true" />
          </div>
        </div>

        <div className="action-row">
          <button type="button" onClick={onPlayShot} disabled={isBallInMotion || gameOver}>
            {isBallInMotion ? 'Ball In Motion...' : 'Play Shot'}
          </button>
          <button type="button" className="secondary" onClick={onRestart}>
            Restart Game
          </button>
        </div>
      </section>

      <section className="status" aria-live="polite">
        <p>
          <strong>Last Outcome:</strong> {lastOutcome}
        </p>
        <p>
          <strong>Commentary:</strong> {commentary}
        </p>
        {gameOver && (
          <p className="game-over">
            Match Over! Final Score: {runs}/{wickets} in {toOvers(ballsPlayed)} overs.
          </p>
        )}
      </section>
    </main>
  );
}
