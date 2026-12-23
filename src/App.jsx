import React, { useMemo, useState } from 'react';
import QRCode from 'qrcode';

const icons = {
  scan: <><path d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3"/><path d="M7 12h10"/></>,
  book: <><path d="M12 6c-3-2-6-2-9-1v13c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Z"/><path d="M12 6v13"/></>,
  target: <><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></>,
  bulb: <><path d="M9 18h6m-5 3h4M8 14c-5-5-1-11 4-11s9 6 4 11c-1 1-1 2-1 3H9c0-1 0-2-1-3Z"/></>,
  camera: <><rect x="3" y="7" width="18" height="13" rx="3"/><path d="m8 7 2-3h4l2 3"/><circle cx="12" cy="13.5" r="3"/></>,
  bits: <><rect x="3" y="4" width="7" height="7" rx="1"/><path d="M15 4h4v7m-4 5h5v5h-5zM4 16h5v5H4z"/></>,
  link: <><path d="m10 13 4-4m-6 7-1 1a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0m2 1 1-1a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-6 0" transform="translate(1 0)"/></>,
  arrow: <><path d="M5 12h14m-6-6 6 6-6 6"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
};
function Icon({ name, size = 20 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name]}</svg>;
}

const stages = [
  { title: 'Detect', icon: 'camera', detail: 'The camera spots a QR code in its view and finds the edges of the code.' },
  { title: 'Locate', icon: 'target', detail: 'The scanner finds the large corner squares to work out the code’s position and direction.' },
  { title: 'Decode', icon: 'bits', detail: 'The scanner reads the small light and dark squares as binary data, or bits.' },
  { title: 'Open', icon: 'link', detail: 'The bits are translated into information, such as a website address your phone can open.' },
];
const questions = [
  { question: 'What do the large squares in the corners help a scanner do?', answers: ['Find the code’s position and direction', 'Choose the website’s colour', 'Charge the phone’s battery'], correct: 0, why: 'The corner squares help the scanner locate and orient the code.' },
  { question: 'What can a QR code contain?', answers: ['Only a photograph', 'Information such as a website address', 'A phone battery'], correct: 1, why: 'A QR code can store information, including a website address.' },
  { question: 'What does the scanner read after locating the code?', answers: ['The colour of your phone', 'The name of the restaurant', 'The pattern of light and dark squares'], correct: 2, why: 'The light and dark squares represent data that can be decoded.' },
  { question: 'What might happen after you scan a menu QR code?', answers: ['Your phone can offer to open the menu website', 'The menu prints automatically', 'Your camera becomes a printer'], correct: 0, why: 'A code can contain a link to the restaurant’s online menu.' },
];

function QRDiagram({ highlight }) {
  const qr = useMemo(() => QRCode.create('https://example.com/menu', { errorCorrectionLevel: 'M' }).modules, []);
  const n = qr.size;
  const cells = [];
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    if (!qr.get(y, x)) continue;
    const corner = (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);
    cells.push(<rect key={`${x}-${y}`} x={x + 4} y={y + 4} width="1" height="1" fill={highlight === 'corners' && corner ? '#6355d9' : highlight === 'data' && !corner ? '#137f78' : '#202238'} />);
  }
  return <svg className="qr-code" viewBox={`0 0 ${n + 8} ${n + 8}`} role="img" aria-label="QR code illustration with highlighted patterns" shapeRendering="crispEdges"><rect width={n + 8} height={n + 8} fill="white"/>{cells}</svg>;
}

function App() {
  const [highlight, setHighlight] = useState('corners');
  const [stage, setStage] = useState(0);
  const [visited, setVisited] = useState([0]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [answeredLesson, setAnsweredLesson] = useState(false);
  const q = questions[questionIndex % questions.length];
  const progress = Math.round((visited.length + Number(answeredLesson)) / 5 * 100);
  function visit(i) {
    setStage(i);
    setVisited(prev => prev.includes(i) ? prev : [...prev, i]);
  }
  function answer(i) {
    if (selected !== null) return;
    setSelected(i);
    setAttempts(a => a + 1);
    if (i === q.correct) setScore(s => s + 1);
    setAnsweredLesson(true);
  }
  function nextQuestion() {
    setQuestionIndex(i => i + 1);
    setSelected(null);
  }
  return <>
    <header className="topbar"><div className="nav-inner">
      <div className="brand"><span className="brand-icon"><Icon name="scan" size={25}/></span><span>QR Code <strong>Explorer</strong></span></div>
      <div className="nav-score"><Icon name="target" size={18}/><span>Score <strong>{score} / {attempts}</strong></span></div>
    </div></header>
    <main className="page">
      <section className="intro">
        <div className="eyebrow"><span className="eyebrow-dot"/> INTERACTIVE MINI-LESSON</div>
        <h1>How do QR codes work?</h1>
        <p>Explore the little squares behind an everyday technology.</p>
      </section>
      <div className="progress-wrap"><div className="progress-label"><span>Lesson progress</span><strong>{progress}%</strong></div><div className="progress-track" role="progressbar" aria-label="Lesson progress" aria-valuenow={progress} aria-valuemin="0" aria-valuemax="100"><div style={{width: `${progress}%`}}/></div></div>
      <div className="main-grid">
        <section className="card diagram-card">
          <div className="section-heading"><span className="icon-box purple"><Icon name="scan"/></span><div><div className="kicker">EXPLORE</div><h2>Inside a QR code</h2></div></div>
          <div className="diagram-stage"><div className="qr-frame"><QRDiagram highlight={highlight}/></div></div>
          <div className="segmented" aria-label="Highlight QR patterns">
            <button className={highlight === 'corners' ? 'active' : ''} onClick={() => setHighlight('corners')} aria-pressed={highlight === 'corners'}><span className="swatch violet"/>Corner markers</button>
            <button className={highlight === 'data' ? 'active' : ''} onClick={() => setHighlight('data')} aria-pressed={highlight === 'data'}><span className="swatch teal"/>Data pattern</button>
          </div>
          <p className="diagram-note" aria-live="polite">{highlight === 'corners' ? 'The three large corner markers help the scanner find and orient the code.' : 'The smaller squares carry encoded information and other details the scanner needs.'}</p>
        </section>
        <div className="right-column">
          <section className="card lesson-card">
            <div className="section-heading"><span className="icon-box blue"><Icon name="book"/></span><div><div className="kicker">THE BASICS</div><h2>In three sentences</h2></div></div>
            <ol className="sentences"><li>Your phone’s camera spots a QR code on a restaurant table.</li><li>The scanner reads its pattern of black and white squares as data.</li><li>Your phone turns that data into something useful, like a link to the menu.</li></ol>
          </section>
          <section className="card quiz-card">
            <div className="section-heading"><span className="icon-box peach"><Icon name="target"/></span><div><div className="kicker">KNOWLEDGE CHECK · {questionIndex + 1}</div><h2>Test your understanding</h2></div></div>
            <p className="question">{q.question}</p>
            <div className="answers">{q.answers.map((a, i) => <button key={`${questionIndex}-${i}`} onClick={() => answer(i)} disabled={selected !== null} className={`answer ${selected !== null && i === q.correct ? 'correct' : ''} ${selected === i && i !== q.correct ? 'incorrect' : ''}`}><span className="letter">{String.fromCharCode(65 + i)}</span><span>{a}</span>{selected !== null && i === q.correct && <Icon name="check" size={17}/>}</button>)}</div>
            {selected !== null && <div className={`feedback ${selected === q.correct ? 'good' : 'bad'}`} role="status"><strong>{selected === q.correct ? 'Correct!' : 'Not quite.'}</strong> {q.why}</div>}
            <button className="next-button" onClick={nextQuestion} disabled={selected === null}>Try another question <Icon name="arrow" size={17}/></button>
          </section>
        </div>
      </div>
      <section className="card walkthrough">
        <div className="section-heading"><span className="icon-box purple"><Icon name="scan"/></span><div><div className="kicker">STEP BY STEP</div><h2>Follow the scan</h2></div></div>
        <div className="steps" role="group" aria-label="Scanning stages">{stages.map((s, i) => <button key={s.title} className={`step ${stage === i ? 'current' : ''}`} onClick={() => visit(i)} aria-pressed={stage === i}><span className="step-icon"><Icon name={s.icon} size={21}/></span><span><small>STEP 0{i + 1}</small><strong>{s.title}</strong></span></button>)}</div>
        <div className="stage-detail" aria-live="polite"><strong>{stages[stage].title}</strong><span>{stages[stage].detail}</span></div>
        <div className="step-controls"><button onClick={() => visit(stage - 1)} disabled={stage === 0}>Previous</button><button onClick={() => visit(stage + 1)} disabled={stage === 3}>Next step <Icon name="arrow" size={15}/></button></div>
      </section>
      <aside className="fact"><span className="fact-icon"><Icon name="bulb" size={22}/></span><div><strong>Fun fact</strong><p>QR stands for “Quick Response.” The code was originally designed to track parts in the automotive industry.</p></div></aside>
      <footer>QR Code Explorer <span>·</span> Learn at your own pace</footer>
    </main>
  </>;
}
export default App;
