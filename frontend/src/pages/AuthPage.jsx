import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Fingerprint } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export default function AuthPage({ mode }) {
  const registering = mode === 'register';
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  function update(event) { setForm({ ...form, [event.target.name]: event.target.value }); }
  async function submit(event) {
    event.preventDefault(); setError('');
    if (registering && form.password !== form.confirmPassword) return setError('Your passwords do not match.');
    setBusy(true);
    try { if (registering) await register(form); else await login(form); navigate('/dashboard'); }
    catch (err) { setError(err.response?.data?.message || 'Could not reach the service. Please try again.'); }
    finally { setBusy(false); }
  }
  return <main className="auth-layout"><Link to="/" className="back-link"><ArrowLeft size={15}/> Back to casework</Link><section className="auth-card"><Link to="/" className="brand"><Fingerprint size={22}/><span>CASEWORK</span></Link><p className="eyebrow">{registering ? 'NEW INVESTIGATOR' : 'INVESTIGATOR ACCESS'}</p><h1>{registering ? 'Your first case starts here.' : 'Welcome back.'}</h1><p className="auth-description">{registering ? 'Create an account to open your private investigation desk.' : 'Sign in to return to your open investigations.'}</p><form onSubmit={submit}>{registering && <label>Full name<input name="name" autoComplete="name" value={form.name} onChange={update} required minLength="2" maxLength="80" placeholder="How should we address you?"/></label>}<label>Email address<input name="email" type="email" autoComplete="email" value={form.email} onChange={update} required placeholder="you@example.com"/></label><label>Password<input name="password" type="password" autoComplete={registering ? 'new-password' : 'current-password'} value={form.password} onChange={update} required minLength="8" placeholder={registering ? 'At least 8 characters' : 'Your password'}/></label>{registering && <label>Confirm password<input name="confirmPassword" type="password" autoComplete="new-password" value={form.confirmPassword} onChange={update} required placeholder="Enter your password again"/></label>}{error && <p className="form-error" role="alert">{error}</p>}<button className="primary-button form-button" disabled={busy}>{busy ? 'Please wait…' : registering ? 'Create investigator account' : 'Sign in to casework'}</button></form><p className="auth-switch">{registering ? 'Already registered?' : 'New to Casework?'} <Link to={registering ? '/login' : '/register'}>{registering ? 'Sign in' : 'Create an account'}</Link></p><p className="auth-footnote">A fictional investigation experience. No real cases or people.</p></section></main>;
}
