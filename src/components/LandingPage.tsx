import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Compass,
  Layers,
  Cpu,
  Database,
  ChevronRight,
  Camera,
  Sparkles,
  Brush,
  Tv,
  Download,
  CheckCircle2,
  Lock,
  X,
  User,
  Chrome,
  LogOut,
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function LandingPage() {
  const {
    setView,
    user,
    toggleTheme,
    theme,
    signInWithGoogle,
    logout,
    loginSimulated,
  } = useAppContext();

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [nameInput, setNameInput] = useState('');

  const handleSimulatedSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim()) {
      loginSimulated(emailInput, nameInput || undefined);
      setAuthModalOpen(false);
      setView('dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#F5F5F5] overflow-x-hidden selection:bg-[#F27D26] selection:text-white font-sans">

      {/* Top Navigation */}
      <header className="fixed top-0 left-0 w-full bg-[#050505]/85 backdrop-blur-md border-b border-white/10 z-50 transition-colors">
        <nav className="flex justify-between items-center w-full px-6 h-16 max-w-7xl mx-auto">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('landing')}>
              <div className="w-8 h-8 rounded bg-[#F27D26] flex items-center justify-center font-bold text-lg text-black"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                G6
              </div>
              <span style={{ fontFamily: "'Bebas Neue', sans-serif" }} className="text-2xl tracking-tight text-white">GUARA SIX</span>
            </div>

            <div className="hidden md:flex gap-6">
              <button
                onClick={() => setView('dashboard')}
                className="text-lg tracking-wider text-[#e1bfb3] hover:text-[#F27D26] transition-colors smooth-hover"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                DASHBOARD
              </button>
              <button
                onClick={() => setView('editor')}
                className="text-lg tracking-wider text-[#e1bfb3] hover:text-[#F27D26] transition-colors smooth-hover"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                3D EDITOR
              </button>
              <button
                onClick={() => setView('dashboard')}
                className="text-lg tracking-wider text-[#e1bfb3] hover:text-[#F27D26] transition-colors smooth-hover"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                INVENTORY
              </button>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="p-1 px-2.5 rounded border border-white/10 text-xs hover:border-[#F27D26] text-zinc-400 hover:text-white transition-all tracking-widest uppercase"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              Mode: {theme === 'dark' ? 'DARK' : 'LIGHT'}
            </button>

            {user ? (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#F27D26] to-amber-300 flex items-center justify-center text-xs font-bold text-black border border-[#F27D26]">
                  {(user.displayName || 'OG')[0]}
                </div>
                <button
                  onClick={logout}
                  className="hidden sm:flex items-center gap-1.5 p-1.5 px-3 rounded text-xs bg-white/5 border border-white/10 text-zinc-400 hover:text-white transition-all"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Sair
                </button>
              </div>
            ) : (
              <button
                onClick={() => setAuthModalOpen(true)}
                className="text-[#e1bfb3] hover:text-white text-lg tracking-wider mr-2 transition-all smooth-hover"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                ENTRAR
              </button>
            )}

            <button
              onClick={() => {
                if (user) {
                  setView('editor');
                } else {
                  setAuthModalOpen(true);
                }
              }}
              className="bg-[#F27D26] hover:brightness-110 text-white text-lg tracking-wider px-6 py-1.5 rounded-sm smooth-hover shadow-lg shadow-[#F27D26]/20 uppercase"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              Novo Projeto
            </button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-[95vh] flex items-center justify-center overflow-hidden hero-grid pt-24 pb-12">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050505]/40 to-[#050505] z-10 pointer-events-none" />

        <div className="container max-w-7xl mx-auto px-6 relative z-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left space-y-6"
          >
            <span className="inline-block px-4 py-1 border border-white/10 bg-white/5 text-[#F27D26] text-sm tracking-widest rounded-sm"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
              AUTOMOTIVE 3D ENGINE v2.0
            </span>
            <h1 style={{ fontFamily: "'Bebas Neue', sans-serif" }} className="text-5xl md:text-7xl leading-tight font-bold tracking-tight text-white mb-4">
              PRECISÃO DE <span className="text-[#F27D26] font-serif italic font-light tracking-normal lowercase">milímetro</span>,<br />
              RESULTADO DE IMERSÃO
            </h1>
            <p className="text-base md:text-lg text-zinc-400 max-w-xl mx-auto lg:mx-0 font-sans leading-relaxed">
              Elimine o erro humano com o primeiro software de wrapping industrial do mundo. Projete, visualize e exporte arquivos de corte com 100% de fidelidade técnica.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={() => {
                  if (user) setView('dashboard');
                  else setAuthModalOpen(true);
                }}
                className="bg-[#F27D26] hover:opacity-90 hover:scale-[1.03] text-black text-2xl px-10 py-3.5 rounded-full smooth-hover shadow-xl shadow-[#F27D26]/20 tracking-wider uppercase"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                Criar conta grátis
              </button>
              <button
                onClick={() => setView('editor')}
                className="border border-white/10 text-white hover:bg-white/5 hover:border-white text-2xl px-10 py-3.5 rounded-full smooth-hover tracking-wider"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                Ver demo 3D
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full max-w-2xl mx-auto relative group"
          >
            <div className="glass-panel p-2.5 rounded-sm border border-white/10 relative overflow-hidden">
              <img
                className="w-full h-auto rounded-sm grayscale group-hover:grayscale-0 smooth-hover duration-500 shadow-2xl"
                src="https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?q=80&w=1200&auto=format&fit=crop"
                alt="3D Car wrap mockup"
              />
              <div className="absolute top-6 right-6 flex flex-col gap-2">
                <div className="glass-panel px-3 py-1.5 flex items-center gap-2 rounded-sm border border-emerald-500/20 bg-black/50">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span style={{ fontFamily: "'Bebas Neue', sans-serif" }} className="text-sm tracking-wider text-white">LIVE RENDER</span>
                </div>
              </div>
              <div className="absolute bottom-6 left-6 glass-panel p-4 rounded-sm border border-white/10 bg-black/65">
                <p style={{ fontFamily: "'Bebas Neue', sans-serif" }} className="text-xs text-[#F27D26] tracking-widest mb-1">PROJETO ATUAL</p>
                <p style={{ fontFamily: "'Bebas Neue', sans-serif" }} className="text-2xl text-white">VW SAVEIRO G6 - FULL WRAP</p>
              </div>
            </div>
            <div className="absolute -top-3 -left-3 w-16 h-16 border-t-2 border-l-2 border-[#F27D26] pointer-events-none" />
            <div className="absolute -bottom-3 -right-3 w-16 h-16 border-b-2 border-r-2 border-[#F27D26] pointer-events-none" />
          </motion.div>
        </div>
      </section>

      {/* Industrial Solutions Bento Grid */}
      <section className="py-24 bg-[#050505] border-t border-white/10">
        <div className="container max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 space-y-2">
            <h2 className="font-serif italic font-medium text-4xl text-[#F5F5F5] tracking-tight">Soluções Industriais</h2>
            <div className="w-12 h-[2px] bg-[#F27D26] mx-auto mt-2" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 glass-panel p-8 rounded-2xl hover:border-[#F27D26] smooth-hover group flex flex-col justify-between">
              <div>
                <Compass className="text-[#F27D26] w-12 h-12 mb-6 group-hover:rotate-12 smooth-hover" />
                <h3 className="font-serif italic text-2xl text-[#F5F5F5] mb-3 tracking-wide">3D Real-time Projection</h3>
                <p className="text-zinc-400 font-sans leading-relaxed text-sm max-w-lg">
                  Visualize cada dobra, vinco e curva com precisão matemática. Nosso motor gráfico simula a tensão real do material sobre a carroceria com modelo 3D real do VW Saveiro G6.
                </p>
              </div>
              <div className="mt-8 flex gap-3">
                <span className="px-3 py-1 border border-white/5 bg-white/5 rounded text-xs tracking-wider text-zinc-400"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}>3D GLTF MODEL</span>
                <span className="px-3 py-1 border border-white/5 bg-white/5 rounded text-xs tracking-wider text-zinc-400"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}>ORBIT CONTROLS</span>
              </div>
            </div>

            <div className="glass-panel p-8 rounded-2xl hover:border-[#F27D26] smooth-hover group flex flex-col justify-between">
              <div>
                <Cpu className="text-[#F27D26] w-10 h-10 mb-6 group-hover:scale-110 smooth-hover" />
                <h3 className="font-serif italic text-2xl text-[#F5F5F5] mb-3 tracking-wide">IA Recognition</h3>
                <p className="text-zinc-400 font-sans text-sm leading-relaxed">
                  Envie uma foto da placa ou silhueta e deixe nossa inteligência identificar o modelo exato e as dimensões nominais da peça em segundos.
                </p>
              </div>
              <div className="mt-6 text-xs text-[#F27D26] tracking-widest flex items-center gap-1"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                SAIBA MAIS <ChevronRight className="w-3.5 h-3.5" />
              </div>
            </div>

            <div className="glass-panel p-8 rounded-2xl hover:border-[#F27D26] smooth-hover group flex flex-col justify-between">
              <div>
                <Database className="text-[#F27D26] w-10 h-10 mb-6 group-hover:scale-110 smooth-hover" />
                <h3 className="font-serif italic text-2xl text-[#F5F5F5] mb-3 tracking-wide">Blueprint Database</h3>
                <p className="text-zinc-400 font-sans text-sm leading-relaxed">
                  Acesso instantâneo e total a mais de 50.000 diagramas técnicos de veículos globais vetorizados e catalogados, atualizados semanalmente.
                </p>
              </div>
              <div className="mt-6 text-xs text-white/50 tracking-widest"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                CADASTRO ATUALIZADO 2026
              </div>
            </div>

            <div className="md:col-span-2 glass-panel p-8 rounded-2xl hover:border-[#F27D26] smooth-hover group flex flex-col md:flex-row gap-8 items-center justify-between">
              <div className="flex-1 space-y-3">
                <Layers className="text-[#F27D26] w-12 h-12 mb-2 group-hover:scale-105 smooth-hover" />
                <h3 className="font-serif italic text-2xl text-[#F5F5F5] tracking-wide">Industrial Export</h3>
                <p className="text-zinc-400 font-sans text-sm leading-relaxed">
                  Gere arquivos de corte prontos para plotters industriais (.AI, .SVG, .PDF). Margens de erro reduzidas a zero com compensação automática de elasticidade do vinil.
                </p>
              </div>
              <div className="w-full md:w-64 bg-white/5 p-4 border border-white/10 rounded-2xl relative">
                <div className="flex justify-between text-xs text-zinc-500 mb-2"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                  <span>EXPORTANDO EXTRATO...</span>
                  <span className="text-[#F27D26] font-bold font-mono">98%</span>
                </div>
                <div className="w-full h-1.5 bg-black/60 rounded-full overflow-hidden">
                  <div className="h-full bg-[#F27D26] w-[98%] transition-all duration-1000" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Workflow Process */}
      <section className="py-24 bg-[#050505] relative">
        <div className="container max-w-7xl mx-auto px-6">
          <h2 className="font-serif italic font-medium text-4xl text-[#F5F5F5] text-center tracking-tight mb-16">Workflow de Precisão</h2>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative items-start">
            <div className="hidden md:block absolute top-[28px] left-[10%] right-[10%] h-[1px] bg-white/10 -z-10" />
            {[
              { icon: Camera, label: 'Photo' },
              { icon: Cpu, label: 'IA Detect' },
              { icon: Compass, label: '3D Map' },
              { icon: Brush, label: 'Design' },
              { icon: Download, label: 'Export' },
            ].map(({ icon: Icon, label }, i) => (
              <div key={label} className="flex flex-col items-center text-center group">
                <div className="w-14 h-14 rounded-full bg-white/5 border-2 border-[#F27D26] flex items-center justify-center text-[#F27D26] group-hover:bg-[#F27D26] group-hover:text-black smooth-hover z-10">
                  <Icon className="w-6 h-6" />
                </div>
                <h4 className="font-serif italic text-lg text-[#F5F5F5] mt-4">{label}</h4>
                <p className="text-zinc-500 text-sm mt-1">Passo {i + 1}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 bg-[#050505] border-t border-white/10">
        <div className="container max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 space-y-2">
            <h2 className="font-serif italic font-medium text-4xl text-[#F5F5F5] tracking-tight">Planos & Preços</h2>
            <div className="w-12 h-[2px] bg-[#F27D26] mx-auto mt-2" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: 'Starter',
                price: '79',
                features: ['5 Projetos / mês', 'Modelos básicos de veículos', 'Export SVG', 'Suporte por email'],
              },
              {
                name: 'Professional',
                price: '199',
                featured: true,
                features: ['Projetos ilimitados', 'Biblioteca completa 50K+', 'Export AI/PDF/SVG', 'IA Recognition', 'Suporte prioritário'],
              },
              {
                name: 'Enterprise',
                price: '399',
                features: ['Multi-Usuário (10+ assentos)', 'Acesso Completo API G6', 'Gerente Técnico dedicado', 'Integração com Plotadoras'],
              },
            ].map((plan) => (
              <div
                key={plan.name}
                className={`glass-panel p-8 rounded-2xl smooth-hover flex flex-col justify-between ${plan.featured ? 'border-[#F27D26]/60 bg-[#F27D26]/5' : 'hover:border-white/20'}`}
              >
                <div>
                  <h3 className="font-serif italic text-2xl text-zinc-300 mb-2">{plan.name}</h3>
                  <div className="flex items-baseline gap-1 mb-8">
                    <span className="text-base text-zinc-400 mr-1 font-mono">R$</span>
                    <span style={{ fontFamily: "'Bebas Neue', sans-serif" }} className="text-5xl text-white">{plan.price}</span>
                    <span className="text-xs text-zinc-400">/mês</span>
                  </div>
                  <ul className="space-y-4 mb-10 text-sm font-sans text-zinc-300">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center gap-3">
                        <CheckCircle2 className="w-4 h-4 text-[#F27D26] shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  onClick={() => {
                    if (user) setView('dashboard');
                    else setAuthModalOpen(true);
                  }}
                  className={`w-full py-3.5 rounded-full text-[#F5F5F5] hover:text-white text-lg tracking-widest hover:bg-white/5 smooth-hover uppercase border ${plan.featured ? 'border-[#F27D26]/50 bg-[#F27D26]/10 text-white' : 'border-white/10'}`}
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  {plan.name === 'Enterprise' ? 'Contatar Vendas' : 'Começar Agora'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#050505] border-t border-white/10 text-zinc-500 font-sans">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-12">
            <div className="space-y-4 max-w-sm">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded bg-[#F27D26] flex items-center justify-center font-bold text-xl text-black"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}>G6</div>
                <span style={{ fontFamily: "'Bebas Neue', sans-serif" }} className="text-2xl tracking-tight text-white">GUARA SIX</span>
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed uppercase">
                LIDERANDO A REVOLUÇÃO DIGITAL NO WRAPPING AUTOMOTIVO COM PRECISÃO INDUSTRIAL E DESIGN DE VANGUARDA.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
              <div className="flex flex-col gap-2.5">
                <span style={{ fontFamily: "'Bebas Neue', sans-serif" }} className="text-white tracking-widest uppercase mb-1">PRODUTO</span>
                <button onClick={() => setView('editor')} className="text-zinc-400 hover:text-white text-sm text-left smooth-hover">3D Editor</button>
                <button onClick={() => setView('dashboard')} className="text-zinc-400 hover:text-white text-sm text-left smooth-hover">Dashboard</button>
              </div>
              <div className="flex flex-col gap-2.5">
                <span style={{ fontFamily: "'Bebas Neue', sans-serif" }} className="text-white tracking-widest uppercase mb-1">SUPORTE</span>
                <a href="#" className="text-zinc-400 hover:text-white text-sm smooth-hover">API Docs</a>
                <a href="mailto:support@guarasix.com" className="text-zinc-400 hover:text-white text-sm smooth-hover">Suporte</a>
              </div>
              <div className="flex flex-col gap-2.5">
                <span style={{ fontFamily: "'Bebas Neue', sans-serif" }} className="text-white tracking-widest uppercase mb-1">LEGAL</span>
                <a href="#" className="text-zinc-400 hover:text-white text-sm smooth-hover">Privacidade</a>
                <a href="#" className="text-zinc-400 hover:text-white text-sm smooth-hover">Termos</a>
              </div>
              <div className="flex flex-col gap-2.5">
                <span style={{ fontFamily: "'Bebas Neue', sans-serif" }} className="text-white tracking-widest uppercase mb-1">SOCIAL</span>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-white text-sm smooth-hover">LinkedIn</a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-white text-sm smooth-hover">Instagram</a>
              </div>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center w-full gap-4 pt-8 border-t border-white/10">
            <span className="text-xs text-zinc-500 tracking-wider">
              © 2026 GUARA SIX. INDUSTRIAL PRECISION FOR VEHICLE WRAPS.
            </span>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span style={{ fontFamily: "'Bebas Neue', sans-serif" }} className="text-sm tracking-wider text-zinc-400">SISTEMA ONLINE</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Auth Modal */}
      <AnimatePresence>
        {authModalOpen && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#111] border border-white/10 w-full max-w-md p-8 rounded-2xl text-[#F5F5F5] relative shadow-2xl"
            >
              <button
                onClick={() => setAuthModalOpen(false)}
                className="absolute top-4 right-4 text-zinc-500 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="text-center mb-6">
                <div className="w-12 h-12 bg-[#F27D26]/20 rounded-full flex items-center justify-center text-[#F27D26] mx-auto mb-3">
                  <User className="w-6 h-6" />
                </div>
                <h3 className="font-serif italic font-medium text-3xl tracking-wide text-white">Guara Six Workspace</h3>
                <p className="text-sm text-zinc-500 font-sans mt-1">
                  Acesse o painel moderno de envelopamento de frotas
                </p>
              </div>
              <button
                onClick={async () => {
                  await signInWithGoogle();
                  setAuthModalOpen(false);
                  setView('dashboard');
                }}
                className="w-full flex items-center justify-center gap-3 py-3 border border-white/10 bg-white/5 hover:bg-white/10 text-white rounded-full font-sans text-sm smooth-hover font-medium uppercase tracking-wider mb-6"
              >
                <Chrome className="w-4 h-4 text-white" />
                Acessar com Google Auth
              </button>
              <div className="relative flex items-center justify-center mb-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-white/10" />
                </div>
                <span className="relative px-3 bg-[#111] text-xs text-zinc-500 uppercase tracking-widest"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                  OU CONFIGURAÇÃO MOCK SIMULADA
                </span>
              </div>
              <form onSubmit={handleSimulatedSubmit} className="space-y-4 font-sans">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-[#F5F5F5]/40 mb-1.5 font-mono">Email de Acesso</label>
                  <input
                    type="email"
                    required
                    placeholder="soliveira.tech@gmail.com"
                    value={emailInput}
                    onChange={e => setEmailInput(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 p-3 text-sm rounded-lg text-white focus:outline-none focus:border-[#F27D26] placeholder:text-zinc-700"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-[#F5F5F5]/40 mb-1.5 font-mono">Nome de Operador (Opcional)</label>
                  <input
                    type="text"
                    placeholder="Samuel Oliveira"
                    value={nameInput}
                    onChange={e => setNameInput(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 p-3 text-sm rounded-lg text-white focus:outline-none focus:border-[#F27D26] placeholder:text-zinc-700"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#F27D26] hover:opacity-95 text-black text-lg uppercase tracking-wider rounded-full font-bold smooth-hover mt-2"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  Entrar no Workspace
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
