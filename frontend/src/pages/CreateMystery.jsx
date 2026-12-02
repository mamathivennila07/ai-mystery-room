import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Fingerprint } from 'lucide-react';
import api from '../services/api.js';
import '../styles/create-mystery.css';

const levels = [
  { id: 'easy', count: '03 suspects · 05 evidence', label: 'Clear leads, a focused investigation.' },
  { id: 'medium', count: '04 suspects · 08 evidence', label: 'Connected clues and conflicting accounts.' },
  { id: 'hard', count: '05 suspects · 12 evidence', label: 'A layered case with deliberate misdirection.' }
];

export default function CreateMystery() {
  const [difficulty, setDifficulty] = useState('medium');
  const [scenario, setScenario] = useState('');
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [stage, setStage] = useState(0);
  const navigate = useNavigate();

  async function submit(event) {
    event.preventDefault();
    setError('');
    if (scenario.trim().length < 20) {
      setError('Please enter a case premise with at least 20 characters.');
      return;
    }

    setBusy(true);
    const timer = setInterval(() => setStage((current) => (current + 1) % 5), 1800);
    try {
      const { data } = await api.post('/investigations/generate', {
        scenario,
        difficulty,
        caseTitle: title,
        location
      });
      navigate(`/investigation/${data.investigation._id}`);
    } catch (e) {
      setError(e.response?.data?.message || 'Could not generate the case. Please try again.');
    } finally {
      clearInterval(timer);
      setBusy(false);
      setStage(0);
    }
  }

  if (busy) {
    return (
      <main className="generating-screen">
        <Fingerprint size={36} />
        <p className="eyebrow">PREPARING YOUR CASE FILE</p>
        <h1>{[
          'Analyzing your story…',
          'Identifying possible suspects…',
          'Building the investigation…',
          'Generating fictional evidence…',
          'Checking case consistency…'
        ][stage]}</h1>
        <p>Complex investigations can take a little time. Keep this window open.</p>
      </main>
    );
  }

  return (
    <main className="workspace">
      <header className="workspace-nav">
        <Link to="/" className="brand"><Fingerprint size={21} /><span>CASEWORK</span></Link>
        <Link to="/dashboard" className="back-link"><ArrowLeft size={15} /> Investigation desk</Link>
      </header>
      <section className="create-layout">
        <div className="create-intro">
          <p className="eyebrow">NEW INVESTIGATION · STEP 01</p>
          <h1>Every mystery<br /><em>begins somewhere.</em></h1>
          <p>Share a story seed. A setting, a secret, something that doesn't add up. The case will be built from there.</p>
          <div className="fiction-note">
            <Fingerprint size={18} />
            <span>Cases, people and evidence in Casework are fictional, generated for the investigation.</span>
          </div>
        </div>
        <form className="create-form" onSubmit={submit}>
          <label>
            CASE PREMISE
            <textarea
              value={scenario}
              onChange={(event) => {
                setScenario(event.target.value);
                setError('');
              }}
              maxLength="4000"
              required
              placeholder="A lighthouse keeper vanishes the night the foghorn stops…"
            />
            <span className="input-hint">{scenario.length} / 4,000 characters · at least 20</span>
          </label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <label>
            CASE TITLE <span className="optional">OPTIONAL</span>
            <input value={title} onChange={(event) => setTitle(event.target.value)} maxLength="100" placeholder="A name for your case" />
          </label>
          <label>
            SETTING <span className="optional">OPTIONAL</span>
            <input value={location} onChange={(event) => setLocation(event.target.value)} maxLength="120" placeholder="Where does the mystery take place?" />
          </label>
          <fieldset>
            <legend>INVESTIGATION DIFFICULTY</legend>
            <div className="difficulty-options">
              {levels.map((level) => (
                <button
                  type="button"
                  className={`difficulty-option ${difficulty === level.id ? 'selected' : ''}`}
                  key={level.id}
                  onClick={() => setDifficulty(level.id)}
                >
                  <span className="radio-dot" />
                  <b>{level.id}</b>
                  <small>{level.count}</small>
                  <small>{level.label}</small>
                </button>
              ))}
            </div>
          </fieldset>
          <button className="primary-button form-button" type="submit">
            Generate investigation <ArrowUpRight size={17} />
          </button>
          <p className="input-hint">Your premise is treated as untrusted input and used only to create fictional material.</p>
        </form>
      </section>
    </main>
  );
}
