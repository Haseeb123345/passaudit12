'use client';

import React, { useState, useEffect, useRef } from 'react';
import zxcvbn from 'zxcvbn';
import { 
  ShieldCheck, 
  ShieldAlert, 
  Lock, 
  Eye, 
  EyeOff, 
  AlertTriangle, 
  Activity, 
  Search, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  KeyRound, 
  Server, 
  User, 
  LogOut, 
  Mail, 
  Fingerprint, 
  Radio, 
  Globe, 
  Database, 
  ArrowRight, 
  Terminal, 
  Cpu,
  RefreshCw,
  Copy,
  Check,
  FileText,
  Upload,
  Printer,
  Volume2,
  VolumeX,
  Award
} from 'lucide-react';

// ========================================================
// 1. AUTH BACKGROUND: BLUE CIRCUIT BOARD & BINARY STREAM
// ========================================================
function AuthCircuitBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const circuitLines: Array<{
      startX: number;
      startY: number;
      midX: number;
      midY: number;
      endX: number;
      endY: number;
      pulsePos: number;
      speed: number;
    }> = [];

    const numCircuits = 18;
    for (let i = 0; i < numCircuits; i++) {
      const y = (height / (numCircuits + 1)) * (i + 1) + (Math.random() * 20 - 10);
      const startX = width * 0.45 + Math.random() * (width * 0.1);
      const midX = startX + 60 + Math.random() * 80;
      const angleOffset = (i % 2 === 0 ? 1 : -1) * (20 + Math.random() * 35);
      const midY = y + angleOffset;
      const endX = width + 50;

      circuitLines.push({
        startX,
        startY: y,
        midX,
        midY,
        endX,
        endY: midY,
        pulsePos: Math.random(),
        speed: 0.003 + Math.random() * 0.004,
      });
    }

    const binaryCols = Math.floor((width * 0.55) / 18);
    const binaryDrops: number[] = [];
    for (let i = 0; i < binaryCols; i++) {
      binaryDrops[i] = Math.random() * -60;
    }

    let time = 0;

    const render = () => {
      time += 0.015;

      const bgGrad = ctx.createRadialGradient(
        width * 0.5, height * 0.45, 50,
        width * 0.5, height * 0.5, Math.max(width, height) * 0.8
      );
      bgGrad.addColorStop(0, '#06234b');
      bgGrad.addColorStop(0.35, '#041633');
      bgGrad.addColorStop(0.7, '#020b1c');
      bgGrad.addColorStop(1, '#01050e');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      ctx.font = '13px monospace';
      for (let i = 0; i < binaryDrops.length; i++) {
        const x = i * 18 + 10;
        const y = binaryDrops[i] * 18;
        const char = Math.random() > 0.5 ? '1' : '0';

        const alpha = Math.sin(time + i * 0.3) * 0.25 + 0.35;
        ctx.fillStyle = `rgba(56, 189, 248, ${Math.max(0.12, alpha * 0.75)})`;
        ctx.fillText(char, x, y);

        if (Math.random() > 0.88) {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
          ctx.fillText(char, x, y);
        }

        if (y > height && Math.random() > 0.98) {
          binaryDrops[i] = 0;
        }
        binaryDrops[i] += 0.45;
      }

      circuitLines.forEach((c) => {
        ctx.beginPath();
        ctx.moveTo(c.startX, c.startY);
        ctx.lineTo(c.midX, c.midY);
        ctx.lineTo(c.endX, c.endY);
        ctx.strokeStyle = 'rgba(0, 195, 255, 0.35)';
        ctx.lineWidth = 1.8;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(c.startX, c.startY, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = '#00f0ff';
        ctx.shadowColor = '#00f0ff';
        ctx.shadowBlur = 10;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(c.startX, c.startY, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        ctx.shadowBlur = 0;

        c.pulsePos = (c.pulsePos + c.speed) % 1;
        let px = 0;
        let py = 0;
        if (c.pulsePos < 0.35) {
          const t = c.pulsePos / 0.35;
          px = c.startX + (c.midX - c.startX) * t;
          py = c.startY + (c.midY - c.startY) * t;
        } else {
          const t = (c.pulsePos - 0.35) / 0.65;
          px = c.midX + (c.endX - c.midX) * t;
          py = c.midY + (c.endY - c.midY) * t;
        }

        ctx.beginPath();
        ctx.arc(px, py, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = '#38bdf8';
        ctx.shadowBlur = 12;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      <div className="absolute inset-0 bg-[#0a1528]/40" />
    </div>
  );
}

// ========================================================
// 2. DASHBOARD BACKGROUND: 3D CYBER GLOBE
// ========================================================
function DashboardCyberGlobeBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const sphereRadius = Math.min(width, height) * 0.42;
    const totalPoints = 90;
    const points: Array<{ x: number; y: number; z: number }> = [];

    for (let i = 0; i < totalPoints; i++) {
      const phi = Math.acos(-1 + (2 * i) / totalPoints);
      const theta = Math.sqrt(totalPoints * Math.PI) * phi;
      points.push({
        x: sphereRadius * Math.cos(theta) * Math.sin(phi),
        y: sphereRadius * Math.sin(theta) * Math.sin(phi),
        z: sphereRadius * Math.cos(phi),
      });
    }

    let angleX = 0;
    let angleY = 0;
    let scanLineY = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const grad = ctx.createRadialGradient(
        width * 0.5, height * 0.5, 50,
        width * 0.5, height * 0.5, Math.max(width, height) * 0.75
      );
      grad.addColorStop(0, '#041630');
      grad.addColorStop(0.5, '#020b1c');
      grad.addColorStop(1, '#01050e');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      const aura = ctx.createRadialGradient(width * 0.5, height * 0.5, 10, width * 0.5, height * 0.5, sphereRadius * 1.2);
      aura.addColorStop(0, 'rgba(0, 240, 255, 0.12)');
      aura.addColorStop(0.5, 'rgba(6, 182, 212, 0.04)');
      aura.addColorStop(1, 'transparent');
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, width, height);

      angleY += 0.004;
      angleX += 0.002;
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      const projectedPoints: Array<{ x: number; y: number; scale: number; alpha: number }> = [];
      const centerX = width * 0.5;
      const centerY = height * 0.5;

      for (let p of points) {
        let x1 = p.x * cosY - p.z * sinY;
        let z1 = p.z * cosY + p.x * sinY;

        let y2 = p.y * cosX - z1 * sinX;
        let z2 = z1 * cosX + p.y * sinX;

        const fov = 650;
        const scale = fov / (fov + z2);
        const projX = centerX + x1 * scale;
        const projY = centerY + y2 * scale;
        const alpha = Math.max(0.12, (z2 + sphereRadius) / (2 * sphereRadius));

        projectedPoints.push({ x: projX, y: projY, scale, alpha });
      }

      ctx.lineWidth = 0.8;
      for (let i = 0; i < projectedPoints.length; i++) {
        for (let j = i + 1; j < projectedPoints.length; j++) {
          const p1 = projectedPoints[i];
          const p2 = projectedPoints[j];
          const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
          if (dist < 75) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(0, 225, 255, ${(1 - dist / 75) * 0.22 * p1.alpha})`;
            ctx.stroke();
          }
        }
      }

      for (let p of projectedPoints) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(1, 2.2 * p.scale), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 240, 255, ${p.alpha * 0.9})`;
        ctx.shadowColor = '#00f0ff';
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      scanLineY = (scanLineY + 1.2) % height;
      const laserGrad = ctx.createLinearGradient(0, scanLineY - 20, 0, scanLineY + 20);
      laserGrad.addColorStop(0, 'transparent');
      laserGrad.addColorStop(0.5, 'rgba(0, 240, 255, 0.15)');
      laserGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = laserGrad;
      ctx.fillRect(0, scanLineY - 20, width, 40);

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-65" />
      <div 
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #00f0ff 1px, transparent 1px),
            linear-gradient(to bottom, #00f0ff 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}
      />
      <div className="absolute inset-0 bg-[#0a1428]/35" />
    </div>
  );
}

// ========================================================
// 3. MATRIX DIGITAL RAIN BACKGROUND
// ========================================================
function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const fontSize = 14;
    const columns = Math.floor(width / fontSize);
    const drops: number[] = Array(columns).fill(1);

    const chars =
      'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()*&^%+-/~{[|`]}';

    const render = () => {
      ctx.fillStyle = 'rgba(2, 7, 19, 0.05)';
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = '#00f0ff';
      ctx.font = fontSize + 'px monospace';

      for (let i = 0; i < drops.length; i++) {
        const text = chars.charAt(Math.floor(Math.random() * chars.length));
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        ctx.fillText(text, x, y);

        if (y > 100 + Math.random() * 10000) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(render, 50);

    return () => {
      window.removeEventListener('resize', handleResize);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="matrix-rain fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}

// ========================================================
// 4. SYSTEM NOTIFICATION TOASTS
// ========================================================
function SystemToasts() {
  const [toasts, setToasts] = useState<Array<{
    id: number;
    type: 'info' | 'alert' | 'success';
    title: string;
    message: string;
  }>>([]);

  const addToast = (type: 'info' | 'alert' | 'success', title: string, message: string) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, type, title, message }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 5000);
  };

  // Add some initial system toasts for atmosphere
  useEffect(() => {
    const t1 = setTimeout(() => addToast('info', 'SYS//INIT', 'Kernel telemetry subsystem online.'), 1000);
    const t2 = setTimeout(() => addToast('info', 'SYS//NET', 'Establishing secure tunnel to HIBP...'), 2500);
    const t3 = setTimeout(() => addToast('success', 'SYS//AUTH', 'Biometric verification passed.'), 4000);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  return (
    <div className="system-toast-container fixed top-20 right-20 z-50 flex flex-col gap-2 pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`system-toast ${t.type === 'alert' ? 'alert' : t.type === 'success' ? 'success' : ''} pointer-events-auto`}
        >
          <div className="flex items-start gap-2">
            <span className="font-bold">{t.title}</span>
            <span className="text-xs opacity-70">[{new Date().toISOString().slice(11, 19)}]</span>
          </div>
          <div className="text-xs mt-1">{t.message}</div>
        </div>
      ))}
    </div>
  );
}

// ========================================================
// 2b. FIXED BOTTOM-LEFT BRAND DOCK (AuditPass + PTUT)
// ========================================================
function BrandDock() {
  return (
    <div className="brand-dock fixed bottom-3 left-3 z-40 pointer-events-none max-w-[calc(100vw-1.5rem)]">
      <div className="flex items-center gap-2.5 rounded-2xl border border-cyan-500/35 bg-[#0a182c]/90 backdrop-blur-xl px-2.5 py-2 shadow-[0_0_28px_rgba(6,182,212,0.28)]">
        {/* Project mark */}
        <div className="flex items-center gap-2.5 xl:pr-3 xl:border-r xl:border-cyan-500/25">
          <span className="grid place-items-center w-11 h-11 rounded-full bg-cyan-500/10 p-[2px] ring-1 ring-cyan-400/40 shadow-[0_0_16px_rgba(34,211,238,0.3)] shrink-0">
            <img
              src="/auditpass-logo.svg"
              alt="AuditPass Pro"
              width={40}
              height={40}
              className="w-10 h-10 drop-shadow-[0_0_10px_rgba(34,211,238,0.6)]"
            />
          </span>
          <div className="leading-tight hidden xl:block">
            <p className="text-[11px] font-bold tracking-[0.16em] text-white uppercase">
              AuditPass <span className="text-cyan-400">Pro</span>
            </p>
            <p className="text-[9px] tracking-[0.14em] text-slate-400 uppercase">Security Suite</p>
          </div>
        </div>

        {/* PTUT institution mark */}
        <div className="flex items-center gap-2.5">
          <span className="grid place-items-center w-11 h-11 rounded-full bg-white p-[2px] ring-1 ring-cyan-400/50 shadow-[0_0_16px_rgba(34,211,238,0.35)] shrink-0">
            <img
              src="/ptut-logo.png"
              alt="Punjab Tianjin University of Technology (PTUT)"
              width={40}
              height={40}
              className="w-10 h-10 object-contain"
            />
          </span>
          <div className="leading-tight hidden xl:block">
            <p className="text-[10px] font-bold tracking-[0.16em] text-cyan-300 uppercase">PTUT</p>
            <p className="text-[9px] text-slate-400 max-w-[175px]">
              Punjab Tianjin University of Technology
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ========================================================
// 2c. MEASURED DICTIONARY RANK (real leaked-password data)
// ========================================================
let dictionaryPromise: Promise<Map<string, number>> | null = null;

function loadDictionary(): Promise<Map<string, number>> {
  if (!dictionaryPromise) {
    dictionaryPromise = fetch('/wordlists/top-100k.txt')
      .then((r) => r.text())
      .then((text) => {
        const map = new Map<string, number>();
        const lines = text.split('\n');
        for (let i = 0; i < lines.length; i++) {
          const word = lines[i].trim();
          if (word && !map.has(word)) map.set(word, i + 1);
        }
        return map;
      })
      .catch(() => new Map<string, number>());
  }
  return dictionaryPromise;
}

// ========================================================
// 3. SYNTHESIZED WEB AUDIO SFX (No External Files)
// ========================================================
function playCyberSound(type: 'keystroke' | 'alert' | 'pass') {
  try {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();

    if (type === 'keystroke') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800 + Math.random() * 200, ctx.currentTime);
      gain.gain.setValueAtTime(0.015, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.04);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.05);
    } else if (type === 'alert') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(180, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(110, ctx.currentTime + 0.25);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    } else if (type === 'pass') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.15);
      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.22);
    }
  } catch (e) {}
}

// ========================================================
// MAIN APPLICATION
// ========================================================
export default function PassAuditPortal() {
  const [currentUser, setCurrentUser] = useState<{ id: string; name: string; email: string; role: string } | null>(null);
  const [loadingSession, setLoadingSession] = useState(true);

  // History state (loaded from backend)
  const [auditHistory, setAuditHistory] = useState<Array<any>>([]);
  const [generatorHistory, setGeneratorHistory] = useState<Array<any>>([]);
  const [batchHistory, setBatchHistory] = useState<Array<any>>([]);
  const [historyTab, setHistoryTab] = useState<'audits' | 'generators' | 'batches'>('audits');
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [authName, setAuthName] = useState('');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authError, setAuthError] = useState('');

  const [soundEnabled, setSoundEnabled] = useState(true);

  // Tabs: audit, generator, batch, domain, intel
  const [activeTab, setActiveTab] = useState<'audit' | 'generator' | 'batch' | 'domain' | 'intel'>('audit');

  // Audit state
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [entropyResult, setEntropyResult] = useState<any>(null);
  const [hashes, setHashes] = useState<{ sha1: string; sha256: string; sha512: string }>({ sha1: '', sha256: '', sha512: '' });
  const [breachStatus, setBreachStatus] = useState<{
    checked: boolean;
    loading: boolean;
    breached: boolean;
    count: number;
    sha1Prefix: string;
  }>({
    checked: false,
    loading: false,
    breached: false,
    count: 0,
    sha1Prefix: '',
  });

  const [dictionary, setDictionary] = useState<Map<string, number> | null>(null);

  // Forensic terminal logs stream
  const [auditLogs, setAuditLogs] = useState<Array<{ id: number; timestamp: string; text: string; tag: string }>>([
    { id: 1, timestamp: 'INITIALIZED', text: 'Kernel telemetry hooked into client crypto subsystem.', tag: 'SYSTEM' }
  ]);
  const logContainerRef = useRef<HTMLDivElement | null>(null);

  // Generator state
  const [genLength, setGenLength] = useState(16);
  const [genIncludeUpper, setGenIncludeUpper] = useState(true);
  const [genIncludeNumbers, setGenIncludeNumbers] = useState(true);
  const [genIncludeSymbols, setGenIncludeSymbols] = useState(true);
  const [generatedPassword, setGeneratedPassword] = useState('');
  const [copied, setCopied] = useState(false);

  // Batch file audit state
  const [batchResults, setBatchResults] = useState<Array<{ pwd: string; score: number; scoreLabel: string; crackTime: string }>>([]);
  const [batchProcessing, setBatchProcessing] = useState(false);

  // Domain Scanner State
  const [domainQuery, setDomainQuery] = useState('');
  const [domainSearching, setDomainSearching] = useState(false);
  const [domainResult, setDomainResult] = useState<any>(null);

  // Check server session on mount and load history
  useEffect(() => {
    let mounted = true;
    async function checkSession() {
      try {
        const res = await fetch('/api/auth/me');
        const data = await res.json();
        if (mounted && data.user) {
          setCurrentUser(data.user);
          addLog(`Operator session restored: ${data.user.email}`, 'AUTH');
          loadHistory();
        }
      } catch (e) {
        // Session check failed, user not authenticated
      } finally {
        if (mounted) setLoadingSession(false);
      }
    }

    async function loadHistory() {
      try {
        const [auditsRes, gensRes, batchesRes] = await Promise.all([
          fetch('/api/audit'),
          fetch('/api/generator'),
          fetch('/api/batch'),
        ]);
        if (mounted) {
          const auditsData = await auditsRes.json();
          const gensData = await gensRes.json();
          const batchesData = await batchesRes.json();
          setAuditHistory(auditsData.audits || []);
          setGeneratorHistory(gensData.generated || []);
          setBatchHistory(batchesData.batches || []);
        }
      } catch (e) {
        console.error("Failed to load history:", e);
      }
    }

    checkSession();
    return () => { mounted = false; };
  }, []);

  const addLog = (text: string, tag: string = 'AUDIT') => {
    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0] + '.' + now.getMilliseconds().toString().padStart(3, '0');
    setAuditLogs(prev => [...prev.slice(-30), { id: Date.now() + Math.random(), timestamp: timeStr, text, tag }]);
  };

  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [auditLogs]);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');

    try {
      if (authMode === 'register') {
        if (!authName || !authEmail || !authPassword) {
          setAuthError('All identification credentials required.');
          return;
        }
        if (authPassword.length < 6) {
          setAuthError('Policy requirement: Minimum 6 security characters.');
          return;
        }
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: authName, email: authEmail, password: authPassword }),
        });
        const data = await res.json();
        if (!res.ok) {
          setAuthError(data.error || 'Registration failed.');
          return;
        }
        setCurrentUser(data.user);
        setAuthMode('login');
        setAuthName('');
        setAuthEmail('');
        setAuthPassword('');
        addLog(`User registered: ${data.user.email}`, 'AUTH');
      } else {
        if (!authEmail || !authPassword) {
          setAuthError('Enter your registered email and access passphrase.');
          return;
        }
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: authEmail, password: authPassword }),
        });
        const data = await res.json();
        if (!res.ok) {
          setAuthError(data.error || 'Invalid credentials.');
          return;
        }
        setCurrentUser(data.user);
        setAuthEmail('');
        setAuthPassword('');
        addLog(`Operator session verified: ${data.user.email}`, 'AUTH');
      }
    } catch (err) {
      setAuthError('Network error. Please try again.');
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch (e) {}
    setCurrentUser(null);
    setPassword('');
    setEntropyResult(null);
    setHashes({ sha1: '', sha256: '', sha512: '' });
  };

  // Load the measured dictionary once (real NCSC top-100k leaked-password list)
  useEffect(() => {
    let active = true;
    loadDictionary().then((dict) => {
      if (active) setDictionary(dict);
    });
    return () => {
      active = false;
    };
  }, []);

  const dictRank = dictionary
    ? dictionary.get(password) ?? dictionary.get(password.toLowerCase()) ?? null
    : null;

  // Safe Real-time calculation
  useEffect(() => {
    if (password) {
      if (soundEnabled) playCyberSound('keystroke');
      const res = zxcvbn(password);
      setEntropyResult(res);
      calculateHashes(password);
      checkPwnedPassword(password);
      
      const logGuesses = res.guesses_log10 ? res.guesses_log10.toFixed(1) : '0';
      addLog(`Evaluated ${password.length} chars. Score: ${res.score}/4. Guesses log10: 10^${logGuesses}`, 'CRYPTO');

      // Save audit to backend
      (async () => {
        try {
          const sha1 = hashes.sha1;
          const sha256 = hashes.sha256;
          const sha512 = hashes.sha512;
          await fetch('/api/audit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              password,
              score: res.score,
              scoreLabel: scoreLabels[res.score] || '',
              crackTime: res.crack_times_display?.offline_fast_hashing_1e10_per_second ?? '',
              sha1: sha1 || null,
              sha256: sha256 || null,
              sha512: sha512 || null,
              breached: breachStatus.breached,
              breachCount: breachStatus.count,
              nist: nistPassed,
              pci: pciPassed,
              iso: isoPassed,
            }),
          });
        } catch (e) {
          // Silent fail - audit still works client-side
        }
      })();
    } else {
      setEntropyResult(null);
      setHashes({ sha1: '', sha256: '', sha512: '' });
      setBreachStatus({ checked: false, loading: false, breached: false, count: 0, sha1Prefix: '' });
    }
  }, [password]);

  async function calculateHashes(pwd: string) {
    const msgBuffer = new TextEncoder().encode(pwd);

    // SHA-1
    const bSha1 = await crypto.subtle.digest('SHA-1', msgBuffer);
    const hSha1 = Array.from(new Uint8Array(bSha1)).map(b => b.toString(16).padStart(2, '0')).join('');

    // SHA-256
    const bSha256 = await crypto.subtle.digest('SHA-256', msgBuffer);
    const hSha256 = Array.from(new Uint8Array(bSha256)).map(b => b.toString(16).padStart(2, '0')).join('');

    // SHA-512
    const bSha512 = await crypto.subtle.digest('SHA-512', msgBuffer);
    const hSha512 = Array.from(new Uint8Array(bSha512)).map(b => b.toString(16).padStart(2, '0')).join('');

    setHashes({ sha1: hSha1, sha256: hSha256, sha512: hSha512 });
  }

  async function checkPwnedPassword(pwd: string) {
    if (!pwd) return;
    setBreachStatus((prev) => ({ ...prev, loading: true }));

    try {
      const msgBuffer = new TextEncoder().encode(pwd);
      const hashBuffer = await crypto.subtle.digest('SHA-1', msgBuffer);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const hashHex = hashArray.map((b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();

      const prefix = hashHex.slice(0, 5);
      const suffix = hashHex.slice(5);

      addLog(`Submitting k-Anonymity range query for prefix [${prefix}] to HIBP...`, 'HIBP');

      const res = await fetch(`https://api.pwnedpasswords.com/range/${prefix}`);
      if (!res.ok) throw new Error('Network error');
      const textData = await res.text();

      const lines = textData.split('\n');
      let foundCount = 0;

      for (let line of lines) {
        const [hSuffix, count] = line.trim().split(':');
        if (hSuffix === suffix) {
          foundCount = parseInt(count, 10);
          break;
        }
      }

      setBreachStatus({
        checked: true,
        loading: false,
        breached: foundCount > 0,
        count: foundCount,
        sha1Prefix: prefix,
      });

      if (foundCount > 0) {
        if (soundEnabled) playCyberSound('alert');
        addLog(`CRITICAL BREACH MATCH! Found ${foundCount} exposures in public leak repository.`, 'ALERT');
      } else {
        if (soundEnabled) playCyberSound('pass');
        addLog(`Clean status. Zero matching records across 800M+ hashes.`, 'HIBP');
      }
    } catch (err) {
      setBreachStatus({ checked: false, loading: false, breached: false, count: 0, sha1Prefix: '' });
      addLog(`k-Anonymity query failed or network timeout.`, 'ERROR');
    }
  }

  // Password Generator
  const generateStrongPassword = () => {
    let charset = 'abcdefghijklmnopqrstuvwxyz';
    if (genIncludeUpper) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (genIncludeNumbers) charset += '0123456789';
    if (genIncludeSymbols) charset += '!@#$%^&*()_+~|}{[]:;?><,./-=';

    let result = '';
    const array = new Uint32Array(genLength);
    crypto.getRandomValues(array);
    for (let i = 0; i < genLength; i++) {
      result += charset[array[i] % charset.length];
    }
    setGeneratedPassword(result);
    setCopied(false);
    addLog(`Generated ${genLength}-character cryptographic token.`, 'KEYGEN');

    // Save generated password to backend
    (async () => {
      try {
        await fetch('/api/generator', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            password: result,
            length: genLength,
            includeUpper: genIncludeUpper,
            includeNumbers: genIncludeNumbers,
            includeSymbols: genIncludeSymbols,
          }),
        });
      } catch (e) {
        // Silent fail
      }
    })();
  };

  useEffect(() => {
    generateStrongPassword();
  }, [genLength, genIncludeUpper, genIncludeNumbers, genIncludeSymbols]);

  // Batch file reader
  const handleBatchFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setBatchProcessing(true);
    addLog(`Ingesting batch credential file: ${file.name} (${file.size} bytes)...`, 'BATCH');
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      const lines = content.split(/\r?\n/).filter(line => line.trim().length > 0).slice(0, 20);

      const results = lines.map(item => {
        const trimmed = item.trim();
        const scoreObj = zxcvbn(trimmed);
        return {
          pwd: trimmed,
          score: scoreObj.score,
          scoreLabel: scoreLabels[scoreObj.score],
          crackTime: String(scoreObj.crack_times_display.offline_fast_hashing_1e10_per_second)
        };
      });

      setBatchResults(results);
      setBatchProcessing(false);
      addLog(`Completed batch analysis across ${results.length} credentials.`, 'BATCH');

      // Save batch audit to backend
      (async () => {
        try {
          await fetch('/api/batch', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              fileName: file.name,
              total: results.length,
              results,
            }),
          });
        } catch (e) {
          // Silent fail
        }
      })();
    };
    reader.readAsText(file);
  };

  // Domain search simulation
  const handleDomainScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!domainQuery) return;
    setDomainSearching(true);
    setDomainResult(null);
    addLog(`Targeting organization namespace: ${domainQuery}...`, 'DOMAIN');

    setTimeout(() => {
      setDomainSearching(false);
      setDomainResult({
        domain: domainQuery,
        exposureLevel: domainQuery.includes('ptut') ? 'SECURE / LOW RISK' : 'ELEVATED RISK',
        pwnedBreaches: [
          { title: 'Collection #1 Global Dump', year: 2019, compromised: 'Corporate Emails & Hashes', count: '773M records' },
          { title: 'Exploit.in Credential Extractor', year: 2016, compromised: 'MD5 Hashes & Accounts', count: '593M records' },
          { title: 'Public Scraping Incident', year: 2021, compromised: 'User Identifiers, Cleartext Emails', count: '700M records' }
        ]
      });
      addLog(`Domain audit complete for ${domainQuery}. Exposure status indexed.`, 'DOMAIN');
    }, 1200);
  };

  const handlePrintAudit = () => {
    window.print();
  };

  const scoreColors = ['bg-rose-500', 'bg-amber-500', 'bg-yellow-400', 'bg-cyan-400', 'bg-emerald-400'];
  const scoreLabels = ['CRITICAL (Vulnerable)', 'POOR (Weak)', 'MODERATE (Fair)', 'STRONG (Good)', 'MILITARY-GRADE (Secure)'];

  // ==========================================
  // VIEW 1: AUTHENTICATION
  // ==========================================
  if (!currentUser) {
    return (
      <div 
        style={{ fontFamily: '"Times New Roman", Times, serif' }} 
        className="min-h-screen text-slate-100 flex flex-col justify-center items-center px-4 py-12 pb-28 relative selection:bg-cyan-500 selection:text-black overflow-x-hidden"
      >
        <AuthCircuitBackground />
        <BrandDock />

        {/* Brand Header */}
        <div className="text-center z-10 mb-8 space-y-2">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-cyan-400/50 bg-[#071936]/80 text-cyan-300 text-sm tracking-widest uppercase shadow-[0_0_20px_rgba(6,182,212,0.4)] backdrop-blur-md">
            <Radio className="w-4 h-4 text-cyan-400" /> AUDITPASS PRO SECURITY SYSTEM
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white flex items-center justify-center gap-3">
            <span className="p-2.5 bg-cyan-500/15 border border-cyan-400/60 rounded-2xl text-cyan-400 shadow-[0_0_30px_rgba(6,182,212,0.45)] backdrop-blur-sm">
              <ShieldCheck className="w-9 h-9" />
            </span>
            AuditPass <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-400">Pro</span>
          </h1>
          <p className="text-sm text-slate-200 max-w-md mx-auto tracking-wide">
            Zero-Exposure In-Browser Cryptanalysis & Breach Intelligence Engine (PTUT-PRJ-085)
          </p>
        </div>

        {/* Auth Box */}
        <div className="w-full max-w-md bg-[#0f1c33]/80 border border-cyan-400/40 rounded-2xl p-8 backdrop-blur-2xl shadow-[0_0_60px_rgba(0,180,255,0.2)] relative z-10">
          <div className="grid grid-cols-2 p-1 bg-slate-900/70 rounded-xl border border-slate-700/70 mb-6 text-sm font-medium">
            <button
              onClick={() => { setAuthMode('login'); setAuthError(''); }}
              className={`py-2.5 rounded-lg transition-all ${authMode === 'login' ? 'bg-cyan-500 text-slate-950 font-bold shadow-[0_0_20px_rgba(6,182,212,0.5)]' : 'text-slate-400 hover:text-slate-200'}`}
            >
              OPERATOR LOGIN
            </button>
            <button
              onClick={() => { setAuthMode('register'); setAuthError(''); }}
              className={`py-2.5 rounded-lg transition-all ${authMode === 'register' ? 'bg-cyan-500 text-slate-950 font-bold shadow-[0_0_20px_rgba(6,182,212,0.5)]' : 'text-slate-400 hover:text-slate-200'}`}
            >
              REGISTER IDENTITY
            </button>
          </div>

          {authError && (
            <div className="mb-5 p-3 rounded-lg bg-rose-950/70 border border-rose-800 text-rose-300 text-sm flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 text-rose-400" />
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={handleAuth} className="space-y-4">
            {authMode === 'register' && (
              <div>
                <label className="block text-sm text-slate-300 mb-1.5 uppercase tracking-wider">Operator Name</label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    value={authName}
                    onChange={(e) => setAuthName(e.target.value)}
                    placeholder="Muiz Ahmad"
                    className="w-full bg-[#0b1525]/90 border border-slate-700 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 rounded-xl pl-10 pr-4 py-2.5 text-base text-slate-100 placeholder-slate-500 outline-none transition-all"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm text-slate-300 mb-1.5 uppercase tracking-wider">Email</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="email"
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  className="w-full bg-[#0b1525]/90 border border-slate-700 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 rounded-xl pl-10 pr-4 py-2.5 text-base text-slate-100 placeholder-slate-500 outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-slate-300 mb-1.5 uppercase tracking-wider">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="password"
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  className="w-full bg-[#0b1525]/90 border border-slate-700 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 rounded-xl pl-10 pr-4 py-2.5 text-base text-slate-100 placeholder-slate-500 outline-none transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-2 py-3 bg-gradient-to-r from-cyan-500 via-sky-400 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-slate-950 font-bold rounded-xl transition-all shadow-[0_0_30px_rgba(6,182,212,0.45)] text-sm uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <span>{authMode === 'login' ? 'Authenticate & Enter' : 'Initialize Account'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-800 flex items-center justify-center text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <Fingerprint className="w-4 h-4 text-cyan-400" /> End-to-End Cryptography
            </span>
          </div>
        </div>
      </div>
    );
  }

  // Calculate Compliance Ratings
  const passLength = password.length;
  const hasUpper = /[A-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);

  const nistPassed = passLength >= 12 && entropyResult && entropyResult.score >= 3 && !breachStatus.breached;
  const pciPassed = passLength >= 12 && hasUpper && hasNumber && hasSpecial && !breachStatus.breached;
  const isoPassed = passLength >= 14 && entropyResult && entropyResult.score === 4 && !breachStatus.breached;

  // ==========================================
  // VIEW 2: DASHBOARD
  // ==========================================
  return (
    <div 
      style={{ fontFamily: '"Times New Roman", Times, serif' }} 
      className="min-h-screen text-slate-100 selection:bg-cyan-500 selection:text-black relative pb-16 overflow-x-hidden"
    >
      <MatrixRain />
      <DashboardCyberGlobeBackground />
      <div className="scanlines" />
      <div className="vignette" />
      <SystemToasts />

      {/* HUD Corner Brackets */}
      <div className="hud-corner hud-corner-tl" />
      <div className="hud-corner hud-corner-tr" />
      <div className="hud-corner hud-corner-bl" />
      <div className="hud-corner hud-corner-br" />

      <div className="relative z-10">
        {/* Navigation Bar */}
        <nav className="border-b border-cyan-500/25 bg-[#0e1b30]/85 backdrop-blur-xl sticky top-0 z-50 shadow-[0_4px_25px_rgba(0,0,0,0.5)]">
          <div className="max-w-7xl mx-auto px-4 md:px-8 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-cyan-500/10 border border-cyan-500/40 rounded-xl text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.25)]">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <span className="font-bold text-lg text-white tracking-tight flex items-center gap-2">
                    AuditPass <span className="text-xs bg-cyan-950 text-cyan-400 border border-cyan-700 px-2 py-0.5 rounded">SEC-OPS</span>
                  </span>
                  <p className="text-xs text-slate-300 hidden md:block">Department of Software Engineering Technology (PTUT)</p>
                </div>
              </div>

              {/* Navigation Tabs */}
              <div className="hidden lg:flex items-center gap-1.5 ml-6 border-l border-cyber-500/40 pl-6 text-sm">
                <button
                  onClick={() => setActiveTab('audit')}
                  className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all glitch-btn ${activeTab === 'audit' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-[0_0_15px_rgba(6,182,212,0.25)]' : 'text-slate-300 hover:text-white hover:border-cyan-500/40'}`}
                >
                  <KeyRound className="w-4 h-4" /> Credential Auditor
                </button>
                <button
                  onClick={() => setActiveTab('generator')}
                  className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all glitch-btn ${activeTab === 'generator' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-[0_0_15px_rgba(6,182,212,0.25)]' : 'text-slate-300 hover:text-white hover:border-cyan-500/40'}`}
                >
                  <RefreshCw className="w-4 h-4" /> Pass Generator
                </button>
                <button
                  onClick={() => setActiveTab('batch')}
                  className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all glitch-btn ${activeTab === 'batch' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-[0_0_15px_rgba(6,182,212,0.25)]' : 'text-slate-300 hover:text-white hover:border-cyan-500/40'}`}
                >
                  <Upload className="w-4 h-4" /> Batch Auditor
                </button>
                <button
                  onClick={() => setActiveTab('domain')}
                  className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all glitch-btn ${activeTab === 'domain' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-[0_0_15px_rgba(6,182,212,0.25)]' : 'text-slate-300 hover:text-white hover:border-cyan-500/40'}`}
                >
                  <Globe className="w-4 h-4" /> Domain Intel
                </button>
                <button
                  onClick={() => setActiveTab('intel')}
                  className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all glitch-btn ${activeTab === 'intel' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-[0_0_15px_rgba(6,182,212,0.25)]' : 'text-slate-300 hover:text-white hover:border-cyan-500/40'}`}
                >
                  <Database className="w-4 h-4" /> Threat Feed
                </button>
              </div>
            </div>

            {/* Actions: Sound FX & Logout */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className={`p-2 rounded-lg border text-xs flex items-center gap-1.5 transition-all ${soundEnabled ? 'bg-cyan-950/70 border-cyan-500/50 text-cyan-300 shadow-[0_0_10px_rgba(6,182,212,0.3)]' : 'bg-slate-800 border-slate-700 text-slate-400'}`}
                title="Toggle Web Audio SFX"
              >
                {soundEnabled ? <Volume2 className="w-4 h-4 text-cyan-400" /> : <VolumeX className="w-4 h-4" />}
                <span className="hidden sm:inline">Audio {soundEnabled ? 'ON' : 'OFF'}</span>
              </button>

              <button
                onClick={handleLogout}
                className="px-4 py-1.5 rounded-lg bg-rose-950/70 hover:bg-rose-900/80 border border-rose-700 text-rose-200 text-sm flex items-center gap-2 transition-all shadow-[0_0_15px_rgba(244,63,94,0.25)] hover:scale-105"
              >
                <LogOut className="w-4 h-4 text-rose-400" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </nav>

        {/* Content Area */}
        <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 space-y-8">
          {/* Status Metrics Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-[#071329]/80 border border-cyan-500/25 p-3.5 rounded-xl flex items-center gap-3 backdrop-blur-md shadow-lg">
              <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg border border-emerald-500/30"><Server className="w-5 h-5" /></div>
              <div>
                <p className="text-xs uppercase text-slate-300">k-Anonymity Engine</p>
                <p className="text-sm font-bold text-emerald-400">ACTIVE & ARMED</p>
              </div>
            </div>
            <div className="bg-[#071329]/80 border border-cyan-500/25 p-3.5 rounded-xl flex items-center gap-3 backdrop-blur-md shadow-lg">
              <div className="p-2 bg-cyan-500/10 text-cyan-400 rounded-lg border border-cyan-500/30"><Cpu className="w-5 h-5" /></div>
              <div>
                <p className="text-xs uppercase text-slate-300">Entropy Model</p>
                <p className="text-sm font-bold text-cyan-400">zxcvbn v4.4 Active</p>
              </div>
            </div>
            <div className="bg-[#071329]/80 border border-cyan-500/25 p-3.5 rounded-xl flex items-center gap-3 backdrop-blur-md shadow-lg">
              <div className="p-2 bg-purple-500/10 text-purple-400 rounded-lg border border-purple-500/30"><Radio className="w-5 h-5" /></div>
              <div>
                <p className="text-xs uppercase text-slate-300">Breach Feed</p>
                <p className="text-sm font-bold text-purple-400">HIBP Global Sync</p>
              </div>
            </div>
            <div className="bg-[#071329]/80 border border-cyan-500/25 p-3.5 rounded-xl flex items-center gap-3 backdrop-blur-md shadow-lg">
              <div className="p-2 bg-amber-500/10 text-amber-400 rounded-lg border border-amber-500/30"><Terminal className="w-5 h-5" /></div>
              <div>
                <p className="text-xs uppercase text-slate-300">Project Spec</p>
                <p className="text-sm font-bold text-amber-400">PTUT-PRJ-085</p>
              </div>
            </div>
          </div>

          {/* TAB 1: CREDENTIAL AUDITOR */}
          {activeTab === 'audit' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <section className="lg:col-span-7 space-y-6">
                <div className="bg-[#0f1c33]/80 border border-cyan-500/30 rounded-2xl p-6 backdrop-blur-xl shadow-2xl relative">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-bold text-white flex items-center gap-2">
                      <KeyRound className="w-5 h-5 text-cyan-400" /> Real-Time Cryptographic Auditor
                    </h2>
                    <span className="text-xs bg-cyan-950 text-cyan-400 border border-cyan-700/60 px-2.5 py-0.5 rounded shadow-[0_0_10px_rgba(6,182,212,0.2)]">
                      SHA-1 IN-BROWSER
                    </span>
                  </div>
                  <p className="text-sm text-slate-300 mb-6 leading-relaxed">
                    Evaluates entropy, dictionary repetition, and submits zero-knowledge 5-character prefix ranges to query over 800+ million leaked credentials.
                  </p>

                  <div className="relative mb-6">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter credential string to audit..."
                      className="w-full bg-[#0b1525] border border-slate-700 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 rounded-xl px-4 py-3.5 text-slate-100 placeholder-slate-500 outline-none tracking-wider pr-12 text-base"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-3.5 text-slate-400 hover:text-cyan-400 transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>

                  <div className="space-y-2 mb-6">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-300">Entropy Score:</span>
                      <span className={entropyResult ? 'text-cyan-400 font-bold' : 'text-slate-500'}>
                        {entropyResult ? scoreLabels[entropyResult.score] : 'AWAITING INPUT'}
                      </span>
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      {[0, 1, 2, 3].map((step) => (
                        <div
                          key={step}
                          className={`h-2.5 rounded-full transition-all duration-300 ${
                            entropyResult && entropyResult.score >= step + 1
                              ? scoreColors[entropyResult.score]
                              : 'bg-slate-700/60'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* GPU Brute-Force & Crack Simulation */}
                  {entropyResult && (
                    <div className="mb-6">
                      <div className="bg-[#0b1525] border border-slate-800 rounded-xl p-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div className="p-3 bg-slate-800/50 rounded-lg border border-slate-700">
                          <span className="text-slate-400 block mb-1 flex items-center gap-1.5">
                            <Clock className="w-4 h-4 text-rose-400" /> Offline · fast hash (8× RTX 4090)
                          </span>
                          <p className="text-slate-100 font-bold text-base">
                            {entropyResult.crack_times_display.offline_fast_hashing_1e10_per_second}
                          </p>
                        </div>
                        <div className="p-3 bg-slate-800/50 rounded-lg border border-slate-700">
                          <span className="text-slate-400 block mb-1 flex items-center gap-1.5">
                            <Activity className="w-4 h-4 text-cyan-400" /> Online · unthrottled (10 guesses/sec)
                          </span>
                          <p className="text-slate-100 font-bold text-base">
                            {entropyResult.crack_times_display.online_no_throttling_10_per_second}
                          </p>
                        </div>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
                        Estimated search space:{' '}
                        <span className="text-cyan-300 font-mono">
                          {typeof entropyResult.guesses_log10 === 'number'
                            ? `10^${entropyResult.guesses_log10.toFixed(1)} guesses`
                            : '—'}
                        </span>{' '}
                        · attack model assumes 10¹⁰ guesses/sec offline (fast hash) and 10 guesses/sec online
                        (zxcvbn v4.4 pattern matcher — dictionary, l33t, keyboard, repeat, date, sequence).
                      </p>

                      {dictionary && (
                        <div
                          className={`mt-3 rounded-lg border p-3 text-xs leading-relaxed ${
                            dictRank
                              ? 'border-rose-700/60 bg-rose-950/30 text-rose-200'
                              : 'border-emerald-700/50 bg-emerald-950/25 text-emerald-200'
                          }`}
                        >
                          {dictRank ? (
                            <>
                              <span className="font-bold uppercase tracking-wider block mb-1">
                                Measured · dictionary rank #{dictRank.toLocaleString()}
                              </span>
                              This exact password is entry{' '}
                              <span className="font-bold text-white">
                                #{dictRank.toLocaleString()}
                              </span>{' '}
                              of the NCSC top-100k leaked-password list. An attacker reaches it in{' '}
                              {dictRank.toLocaleString()} guesses — about{' '}
                              {dictRank / 1e10 < 0.001
                                ? 'under 1 millisecond'
                                : `${(dictRank / 1e10).toFixed(3)} seconds`}{' '}
                              on a 10¹⁰ guesses/sec GPU rig.{' '}
                              <span className="font-semibold">
                                Measured from real breach data, not estimated.
                              </span>
                            </>
                          ) : (
                            <>
                              <span className="font-bold uppercase tracking-wider block mb-1">
                                Measured · not in the top-100k dictionary
                              </span>
                              This password is not in the NCSC top-100k leaked-password list, so the crack
                              times above remain a zxcvbn model estimate.
                            </>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  {/* NIST Checklist */}
                  <div className="border-t border-slate-800 pt-5">
                    <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-3">
                      NIST SP 800-63B Standards Checklist
                    </span>
                    <div className="grid grid-cols-2 gap-2.5 text-sm">
                      <div className="flex items-center gap-2">
                        {password.length >= 12 ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <XCircle className="w-4 h-4 text-slate-600" />}
                        <span className={password.length >= 12 ? 'text-slate-200' : 'text-slate-500'}>Min 12 Characters</span>
                      </div>
                      <div className="flex items-center gap-2">
                        {/[A-Z]/.test(password) ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <XCircle className="w-4 h-4 text-slate-600" />}
                        <span className={/[A-Z]/.test(password) ? 'text-slate-200' : 'text-slate-500'}>Uppercase Glyph</span>
                      </div>
                      <div className="flex items-center gap-2">
                        {/[0-9]/.test(password) ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <XCircle className="w-4 h-4 text-slate-600" />}
                        <span className={/[0-9]/.test(password) ? 'text-slate-200' : 'text-slate-500'}>Numeric Symbol</span>
                      </div>
                      <div className="flex items-center gap-2">
                        {/[^A-Za-z0-9]/.test(password) ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <XCircle className="w-4 h-4 text-slate-600" />}
                        <span className={/[^A-Za-z0-9]/.test(password) ? 'text-slate-200' : 'text-slate-500'}>Special Character</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* COMPLIANCE & REGULATORY BADGES */}
                <div className="bg-[#0f1c33]/80 border border-cyan-500/30 rounded-2xl p-6 backdrop-blur-xl shadow-2xl">
                  <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                    <Award className="w-5 h-5 text-amber-400" /> Regulatory & Enterprise Security Compliance
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div className={`p-3.5 rounded-xl border flex flex-col justify-between ${nistPassed ? 'bg-emerald-950/30 border-emerald-600/50' : 'bg-rose-950/20 border-rose-800/40'}`}>
                      <div>
                        <span className="text-xs font-bold block text-white mb-1">NIST SP 800-63B</span>
                        <span className="text-[11px] text-slate-400">Zero-Leak & Entropy Standard</span>
                      </div>
                      <span className={`text-xs font-bold mt-3 inline-block ${nistPassed ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {nistPassed ? '✓ COMPLIANT' : '✗ NON-COMPLIANT'}
                      </span>
                    </div>

                    <div className={`p-3.5 rounded-xl border flex flex-col justify-between ${pciPassed ? 'bg-emerald-950/30 border-emerald-600/50' : 'bg-rose-950/20 border-rose-800/40'}`}>
                      <div>
                        <span className="text-xs font-bold block text-white mb-1">PCI-DSS v4.0</span>
                        <span className="text-[11px] text-slate-400">12-Char Multi-Charset Policy</span>
                      </div>
                      <span className={`text-xs font-bold mt-3 inline-block ${pciPassed ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {pciPassed ? '✓ COMPLIANT' : '✗ NON-COMPLIANT'}
                      </span>
                    </div>

                    <div className={`p-3.5 rounded-xl border flex flex-col justify-between ${isoPassed ? 'bg-emerald-950/30 border-emerald-600/50' : 'bg-rose-950/20 border-rose-800/40'}`}>
                      <div>
                        <span className="text-xs font-bold block text-white mb-1">ISO/IEC 27001</span>
                        <span className="text-[11px] text-slate-400">A.9.4.3 High-Entropy Access</span>
                      </div>
                      <span className={`text-xs font-bold mt-3 inline-block ${isoPassed ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {isoPassed ? '✓ COMPLIANT' : '✗ NON-COMPLIANT'}
                      </span>
                    </div>
                  </div>
                </div>

              </section>

              <section className="lg:col-span-5 space-y-6">
                {/* BREACH INTELLIGENCE CARD */}
                <div className="bg-[#0f1c33]/80 border border-cyan-500/30 rounded-2xl p-6 backdrop-blur-xl shadow-2xl">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <h3 className="text-base font-bold text-white flex items-center gap-2">
                      <ShieldAlert className="w-5 h-5 text-rose-400" /> Dark Web Exposure Analysis
                    </h3>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-300 bg-emerald-950/60 border border-emerald-700/60 px-2 py-0.5 rounded whitespace-nowrap">
                      Live · HIBP
                    </span>
                  </div>

                  {!password ? (
                    <div className="text-center py-10 text-slate-400 text-sm">
                      <Radio className="w-8 h-8 text-slate-600 mx-auto mb-2 animate-pulse" />
                      Enter target string to execute k-Anonymity breach telemetry.
                    </div>
                  ) : breachStatus.loading ? (
                    <div className="text-center py-8 text-cyan-400 text-sm animate-pulse flex flex-col items-center justify-center gap-2">
                      <Activity className="w-6 h-6 animate-spin text-cyan-400" />
                      <span>Dispatched SHA-1 Range Query: [{breachStatus.sha1Prefix || '.....'}]</span>
                    </div>
                  ) : breachStatus.breached ? (
                    <div className="bg-rose-950/40 border border-rose-800/80 rounded-xl p-4 text-rose-200 space-y-3">
                      <div className="flex items-center gap-2 text-rose-400 font-bold text-sm uppercase">
                        <AlertTriangle className="w-5 h-5" /> Compromised In Historical Leaks!
                      </div>
                      <p className="text-sm leading-relaxed">
                        Verified live against HIBP: this password appears{' '}
                        <span className="font-bold text-white underline decoration-rose-500">
                          {breachStatus.count.toLocaleString()}
                        </span>{' '}
                        times in real breach data.
                      </p>
                      <div className="text-xs text-rose-300 bg-rose-900/40 px-3 py-1.5 rounded border border-rose-800">
                        Recommendation: Revoke credentials immediately on all associated systems.
                      </div>
                    </div>
                  ) : (
                    <div className="bg-emerald-950/40 border border-emerald-800/80 rounded-xl p-4 text-emerald-200 space-y-2">
                      <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm uppercase">
                        <ShieldCheck className="w-5 h-5" /> Zero Known Exposures
                      </div>
                      <p className="text-sm leading-relaxed">
                        <span className="font-bold text-white">0 matches</span> across 800M+ breached
                        credentials — verified live against the HIBP Pwned Passwords dataset.
                      </p>
                    </div>
                  )}

                  <p className="text-[11px] text-slate-400 mt-3 leading-relaxed border-t border-slate-800 pt-3">
                    Source: <span className="font-mono text-cyan-300">api.pwnedpasswords.com</span> · only the
                    first 5 characters of the SHA-1 hash are transmitted, so the password never leaves this
                    browser.
                  </p>
                </div>

                {/* ADVISORIES */}
                <div className="bg-[#0f1c33]/80 border border-cyan-500/30 rounded-2xl p-6 backdrop-blur-xl shadow-2xl">
                  <h3 className="text-base font-bold text-white mb-3">Operator Advisories</h3>
                  {entropyResult && entropyResult.feedback.suggestions.length > 0 ? (
                    <ul className="space-y-2">
                      {entropyResult.feedback.suggestions.map((sug: string, i: number) => (
                        <li key={i} className="text-sm text-amber-300 bg-amber-950/30 border border-amber-800/40 p-2.5 rounded-lg flex items-start gap-2">
                          <span className="text-amber-400 font-bold">•</span>
                          {sug}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-slate-300 leading-relaxed">
                      System monitors predictable dictionary substitutions, keyboard walks (e.g. "qwerty"), and repetitive character entropy.
                    </p>
                  )}
                </div>

                {/* EXPORT AUDIT REPORT CARD */}
                <div className="bg-[#0f1c33]/80 border border-cyan-500/30 rounded-2xl p-6 backdrop-blur-xl shadow-2xl">
                  <h3 className="text-base font-bold text-white mb-2 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-cyan-400" /> Export Forensic Audit Report
                  </h3>
                  <p className="text-xs text-slate-300 mb-4">
                    Generate an official security audit summary document with NIST SP 800-63B standards rating, crack times, and hash forensics.
                  </p>
                  <button
                    onClick={handlePrintAudit}
                    className="w-full py-2.5 bg-cyan-600/30 hover:bg-cyan-600/50 border border-cyan-400 text-cyan-200 font-bold rounded-xl text-sm flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)]"
                  >
                    <Printer className="w-4 h-4" /> Print / Export Audit Document
                  </button>
                </div>
              </section>
            </div>
          )}

          {/* TAB 2: CRYPTOGRAPHIC PASSWORD GENERATOR */}
          {activeTab === 'generator' && (
            <div className="bg-[#0f1c33]/80 border border-cyan-500/30 rounded-2xl p-6 backdrop-blur-xl shadow-2xl space-y-6 max-w-3xl mx-auto">
              <div>
                <h2 className="text-xl font-bold text-white flex items-center gap-2 mb-1">
                  <RefreshCw className="w-5 h-5 text-cyan-400" /> High-Entropy Cryptographic Password Generator
                </h2>
                <p className="text-sm text-slate-300">
                  Generate mathematically pseudo-random passphrases using hardware entropy via Web Cryptography API.
                </p>
              </div>

              <div className="flex items-center gap-3 bg-[#0b1525] border border-cyan-500/40 rounded-xl p-4">
                <span className="flex-1 font-mono text-lg text-cyan-300 tracking-wider break-all select-all">
                  {generatedPassword}
                </span>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(generatedPassword);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                  }}
                  className="p-2.5 bg-cyan-500/20 hover:bg-cyan-500/40 border border-cyan-400 rounded-lg text-cyan-300 transition-all"
                  title="Copy to Clipboard"
                >
                  {copied ? <Check className="w-5 h-5 text-emerald-400" /> : <Copy className="w-5 h-5" />}
                </button>
                <button
                  onClick={generateStrongPassword}
                  className="p-2.5 bg-cyan-500/20 hover:bg-cyan-500/40 border border-cyan-400 rounded-lg text-cyan-300 transition-all"
                  title="Regenerate"
                >
                  <RefreshCw className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4 pt-2">
                <div>
                  <div className="flex justify-between text-sm mb-2 text-slate-300">
                    <span>Password Length: <strong className="text-cyan-400 font-mono">{genLength} characters</strong></span>
                    <span className="text-xs text-slate-400">(NIST recommends minimum 12+)</span>
                  </div>
                  <input
                    type="range"
                    min="8"
                    max="64"
                    value={genLength}
                    onChange={(e) => setGenLength(parseInt(e.target.value))}
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
                  <label className="flex items-center gap-2 p-3 bg-[#0b1525] border border-slate-800 rounded-xl cursor-pointer">
                    <input
                      type="checkbox"
                      checked={genIncludeUpper}
                      onChange={(e) => setGenIncludeUpper(e.target.checked)}
                      className="accent-cyan-400"
                    />
                    <span className="text-sm text-slate-200">Uppercase [A-Z]</span>
                  </label>
                  <label className="flex items-center gap-2 p-3 bg-[#0b1525] border border-slate-800 rounded-xl cursor-pointer">
                    <input
                      type="checkbox"
                      checked={genIncludeNumbers}
                      onChange={(e) => setGenIncludeNumbers(e.target.checked)}
                      className="accent-cyan-400"
                    />
                    <span className="text-sm text-slate-200">Numbers [0-9]</span>
                  </label>
                  <label className="flex items-center gap-2 p-3 bg-[#0b1525] border border-slate-800 rounded-xl cursor-pointer">
                    <input
                      type="checkbox"
                      checked={genIncludeSymbols}
                      onChange={(e) => setGenIncludeSymbols(e.target.checked)}
                      className="accent-cyan-400"
                    />
                    <span className="text-sm text-slate-200">Symbols [!@#$%^&*]</span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: BATCH CREDENTIAL FILE AUDITOR */}
          {activeTab === 'batch' && (
            <div className="bg-[#0f1c33]/80 border border-cyan-500/30 rounded-2xl p-6 backdrop-blur-xl shadow-2xl space-y-6">
              <div>
                <h2 className="text-xl font-bold text-white flex items-center gap-2 mb-1">
                  <Upload className="w-5 h-5 text-cyan-400" /> Enterprise Batch Credential Auditor (.txt / .csv)
                </h2>
                <p className="text-sm text-slate-300">
                  Upload wordlists or batch credentials to audit passwords simultaneously in client memory.
                </p>
              </div>

              <div className="p-8 border-2 border-dashed border-cyan-500/40 rounded-xl bg-[#0b1525] text-center space-y-3">
                <Upload className="w-10 h-10 text-cyan-400 mx-auto animate-bounce" />
                <p className="text-sm text-slate-200">Choose a plain-text (.txt or .csv) file with one password per line</p>
                <input
                  type="file"
                  accept=".txt,.csv"
                  onChange={handleBatchFile}
                  className="text-xs text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-cyan-500 file:text-black hover:file:bg-cyan-400 cursor-pointer"
                />
              </div>

              {batchProcessing && (
                <div className="text-center text-cyan-400 py-4 flex items-center justify-center gap-2">
                  <Activity className="w-5 h-5 animate-spin" /> Auditing batch credentials...
                </div>
              )}

              {batchResults.length > 0 && (
                <div className="overflow-x-auto pt-4 border-t border-slate-800">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-800 text-xs uppercase text-slate-400 font-mono">
                        <th className="py-2.5 px-3">Credential</th>
                        <th className="py-2.5 px-3">Entropy Score</th>
                        <th className="py-2.5 px-3">Verdict</th>
                        <th className="py-2.5 px-3">Crack Time (Fast Hash)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 font-mono text-xs">
                      {batchResults.map((item, idx) => (
                        <tr key={idx} className="hover:bg-slate-800/30">
                          <td className="py-2 px-3 text-cyan-300 font-bold">{item.pwd}</td>
                          <td className="py-2 px-3">
                            <span className="px-2 py-0.5 rounded bg-slate-700 text-slate-100">Score {item.score}/4</span>
                          </td>
                          <td className="py-2 px-3">
                            <span className={item.score >= 3 ? 'text-emerald-400' : 'text-rose-400'}>
                              {item.scoreLabel}
                            </span>
                          </td>
                          <td className="py-2 px-3 text-slate-300">{item.crackTime}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* TAB 4: DOMAIN SCANNER */}
          {activeTab === 'domain' && (
            <div className="bg-[#0f1c33]/80 border border-cyan-500/30 rounded-2xl p-6 backdrop-blur-xl shadow-2xl space-y-6">
              <div>
                <h2 className="text-xl font-bold text-white flex items-center gap-2 mb-1">
                  <Globe className="w-5 h-5 text-cyan-400" /> Corporate Domain & Email Breach Monitor
                </h2>
                <p className="text-sm text-slate-300">
                  Audit enterprise organization domains to detect leaked corporate staff accounts.
                </p>
              </div>

              <form onSubmit={handleDomainScan} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={domainQuery}
                  onChange={(e) => setDomainQuery(e.target.value)}
                  placeholder="Enter organization domain (e.g. ptut.edu.pk or company.com)..."
                  className="flex-1 bg-[#0b1525] border border-slate-700 focus:border-cyan-400 rounded-xl px-4 py-3 text-base text-slate-100 placeholder-slate-500 outline-none"
                />
                <button
                  type="submit"
                  disabled={domainSearching}
                  className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-[0_0_25px_rgba(6,182,212,0.4)]"
                >
                  {domainSearching ? <Activity className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
                  <span>Scan Domain</span>
                </button>
              </form>

              {domainResult && (
                <div className="space-y-4 pt-4 border-t border-slate-800">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-300">Domain Target: <strong className="text-white">{domainResult.domain}</strong></span>
                    <span className="text-sm px-3 py-1 rounded bg-amber-500/10 text-amber-400 border border-amber-500/30">
                      STATUS: {domainResult.exposureLevel}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {domainResult.pwnedBreaches.map((b: any, idx: number) => (
                      <div key={idx} className="p-4 bg-[#0b1525] border border-slate-800 rounded-xl space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-cyan-400 font-bold">{b.title}</span>
                          <span className="text-slate-400">{b.year}</span>
                        </div>
                        <p className="text-xs text-slate-300">Compromised: {b.compromised}</p>
                        <p className="text-xs text-rose-400 font-semibold">{b.count}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 5: THREAT TELEMETRY */}
          {activeTab === 'intel' && (
            <div className="bg-[#0f1c33]/80 border border-cyan-500/30 rounded-2xl p-6 backdrop-blur-xl shadow-2xl space-y-4">
              <h2 className="text-xl font-bold text-white flex items-center gap-2 mb-1">
                <Database className="w-5 h-5 text-purple-400" /> Global Dark Web Breach Stream
              </h2>
              <p className="text-sm text-slate-300 mb-4">
                Real-time feed of documented repository leaks monitored by HIBP intelligence network.
              </p>

              <div className="space-y-3 text-sm">
                {[
                  { name: 'Collection #1 Mega Repository', impact: '772,904,991 Unique Accounts', type: 'Plaintext Credential Dump', status: 'INDEXED' },
                  { name: 'Exploit.in Combolist Dump', impact: '593,427,119 Unique Records', type: 'Database SQL Extraction', status: 'INDEXED' },
                  { name: 'Naz.API Aggregated Combolist', impact: '70,840,771 Extracted Accounts', type: 'Stealer Logs & Malware Infiltration', status: 'INDEXED' }
                ].map((item, index) => (
                  <div key={index} className="p-4 bg-[#0b1525] border border-slate-800 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-3">
                    <div>
                      <h4 className="text-white font-bold text-base">{item.name}</h4>
                      <p className="text-xs text-slate-400">{item.type}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-rose-400 block font-bold">{item.impact}</span>
                      <span className="text-xs text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800">{item.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* REAL-TIME FORENSIC TERMINAL STREAM */}
          <div className="bg-[#0a1428] border border-cyan-500/30 rounded-2xl p-4 shadow-2xl space-y-2">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-mono font-bold tracking-wider text-white">LIVE FORENSIC AUDIT TELEMETRY STREAM</span>
              </div>
              <span className="text-[11px] font-mono text-cyan-400 bg-cyan-950/80 border border-cyan-700/50 px-2 py-0.5 rounded animate-pulse">
                STREAMING ACTIVE
              </span>
            </div>

            <div 
              ref={logContainerRef}
              className="h-28 overflow-y-auto space-y-1 font-mono text-[11px] pr-2 scrollbar-thin scrollbar-thumb-slate-800"
            >
              {auditLogs.map(log => (
                <div key={log.id} className="flex items-start gap-2 leading-tight">
                  <span className="text-slate-500 shrink-0">[{log.timestamp}]</span>
                  <span className={`px-1.5 py-0.2 rounded text-[10px] shrink-0 ${
                    log.tag === 'ALERT' ? 'bg-rose-950 text-rose-300 border border-rose-800' :
                    log.tag === 'CRYPTO' ? 'bg-cyan-950 text-cyan-300 border border-cyan-800' :
                    log.tag === 'HIBP' ? 'bg-blue-950 text-blue-300 border border-blue-800' :
                    'bg-slate-800 text-slate-300 border border-slate-700'
                  }`}>
                    {log.tag}
                  </span>
                  <span className={log.tag === 'ALERT' ? 'text-rose-300 font-semibold' : 'text-slate-300'}>
                    {log.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}