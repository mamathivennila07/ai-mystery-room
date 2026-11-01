import { Navigate, Route, Routes, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import Landing from './pages/Landing.jsx';
import AuthPage from './pages/AuthPage.jsx';
import Dashboard from './pages/Dashboard.jsx';
import CreateMystery from './pages/CreateMystery.jsx';
import InvestigationRoom from './pages/InvestigationRoom.jsx';
import ResultPage from './pages/ResultPage.jsx';
import Profile from './pages/Profile.jsx';
function Protected({children}){const{user,loading}=useAuth();if(loading)return <div className="loading-screen">Opening your case files…</div>;return user?children:<Navigate to="/login" replace/>;}
function AppRoutes(){const{user}=useAuth();return <Routes><Route path="/" element={<Landing/>}/><Route path="/login" element={user?<Navigate to="/dashboard" replace/>:<AuthPage mode="login"/>}/><Route path="/register" element={user?<Navigate to="/dashboard" replace/>:<AuthPage mode="register"/>}/><Route path="/dashboard" element={<Protected><Dashboard/></Protected>}/><Route path="/profile" element={<Protected><Profile/></Protected>}/><Route path="/create-mystery" element={<Protected><CreateMystery/></Protected>}/><Route path="/investigation/:id" element={<Protected><InvestigationRoom/></Protected>}/><Route path="/investigation/:id/result" element={<Protected><ResultPage/></Protected>}/><Route path="*" element={<main className="not-found"><p className="eyebrow">404 · FILE NOT FOUND</p><h1>This case file is missing.</h1><Link to="/">Return to home</Link></main>}/></Routes>;}
export default function App(){return <AuthProvider><AppRoutes/></AuthProvider>;}

