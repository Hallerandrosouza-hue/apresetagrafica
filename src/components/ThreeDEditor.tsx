import React, { useState, useEffect, Suspense, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Bell,
  Settings,
  ChevronRight,
  CloudUpload,
  Download,
  RotateCw,
  ZoomIn,
  Move,
  Grid3X3,
  Sparkles,
  CheckCircle,
  ArrowLeft,
  Image as ImageIcon,
  RefreshCw,
} from 'lucide-react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, ContactShadows, Environment } from '@react-three/drei';

import { useAppContext } from '../context/AppContext';
import { useProjectsQuery, useSaveProjectMutation } from '../hooks/useProjects';
import { Project } from '../types';
import { Saveiro } from '../3d/Saveiro';
import useGerenciadorDeCores from '../3d/GerenciadorDeCores';
import { useGerenciadorDeTexturas } from '../3d/GerenciadorDeTexturas';

const VEHICLE_PIECES = ['CAPÔ', 'PORTAS (PAR)', 'LATERAL TRASEIRA', 'TETO', 'PARA-CHOQUES'] as const;
type VehiclePiece = (typeof VEHICLE_PIECES)[number];

const PIECE_TO_3D: Record<VehiclePiece, string | null> = {
  'CAPÔ': 'capo',
  'PORTAS (PAR)': 'porta',
  'LATERAL TRASEIRA': 'traseira',
  'TETO': 'teto',
  'PARA-CHOQUES': 'traseira',
};

const PIECE_TO_GROUP: Record<VehiclePiece, 'lataria' | 'teto'> = {
  'CAPÔ': 'lataria',
  'PORTAS (PAR)': 'lataria',
  'LATERAL TRASEIRA': 'lataria',
  'TETO': 'teto',
  'PARA-CHOQUES': 'lataria',
};

function LoadingFallback() {
  return (
    <mesh>
      <boxGeometry args={[1, 0.5, 2]} />
      <meshStandardMaterial color="#F27D26" opacity={0.3} transparent />
    </mesh>
  );
}

export default function ThreeDEditor() {
  const {
    user,
    setView,
    activeProjectId,
  } = useAppContext();

  const { data: projects = [] } = useProjectsQuery(user?.uid);
  const saveProjectMutation = useSaveProjectMutation();
  const { cores, MudarCorPeca, ResetarCores } = useGerenciadorDeCores();
  const { texturas, setarTexturaPeca, resetarPeca } = useGerenciadorDeTexturas();

  const [project, setProject] = useState<Project | null>(null);
  const [selectedPiece, setSelectedPiece] = useState<VehiclePiece>('CAPÔ');
  const [isGridActive, setIsGridActive] = useState(true);
  const [exportFormat, setExportFormat] = useState('Adobe Illustrator (.ai)');
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [isProjectSaved, setIsProjectSaved] = useState(false);
  const orbitRef = useRef<any>(null);

  const pieceKey = PIECE_TO_3D[selectedPiece];
  const groupKey = PIECE_TO_GROUP[selectedPiece];
  const temTextura = pieceKey !== null && !!texturas[pieceKey === 'porta' ? 'porta_direita' : pieceKey];
  const texturaAtual = pieceKey !== null ? texturas[pieceKey === 'porta' ? 'porta_direita' : pieceKey] : null;

  useEffect(() => {
    let target = projects.find((p) => p.id === activeProjectId);
    if (!target && projects.length > 0) target = projects[0];
    if (target) setProject(target);
  }, [activeProjectId, projects]);

  const handlePecaClick3D = (nome3D: string) => {
    const found = VEHICLE_PIECES.find(p => {
      const key = PIECE_TO_3D[p];
      return key === nome3D || (key === 'porta' && (nome3D === 'porta_direita' || nome3D === 'porta_esquerda'));
    });
    if (found) setSelectedPiece(found);
  };

  const handleUploadTextura = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !pieceKey) return;
    const url = URL.createObjectURL(file);
    if (pieceKey === 'porta') {
      setarTexturaPeca('porta_direita', url, { escala: 1.5, offset: [0, 0] });
      setarTexturaPeca('porta_esquerda', url, { escala: 1.5, offset: [0, 0] });
    } else {
      setarTexturaPeca(pieceKey, url, { escala: 1.5, offset: [0, 0] });
    }
    e.target.value = '';
  };

  const handleRemoveTextura = () => {
    if (!pieceKey) return;
    if (pieceKey === 'porta') {
      resetarPeca('porta_direita');
      resetarPeca('porta_esquerda');
    } else {
      resetarPeca(pieceKey);
    }
  };

  const handleUpdateTextura = (field: 'escala' | 'offsetX' | 'offsetY', value: number) => {
    if (!pieceKey || !texturaAtual) return;
    const newConfig = { ...texturaAtual };
    if (field === 'escala') newConfig.escala = value;
    else if (field === 'offsetX') newConfig.offset = [value, texturaAtual.offset[1]];
    else newConfig.offset = [texturaAtual.offset[0], value];

    if (pieceKey === 'porta') {
      setarTexturaPeca('porta_direita', texturaAtual.url, newConfig);
      setarTexturaPeca('porta_esquerda', texturaAtual.url, newConfig);
    } else {
      setarTexturaPeca(pieceKey, texturaAtual.url, newConfig);
    }
  };

  const handleSave = () => {
    if (!project) return;
    const updated: Project = {
      ...project,
      updatedAt: Date.now(),
    };
    saveProjectMutation.mutate(updated, {
      onSuccess: () => {
        setIsProjectSaved(true);
        setTimeout(() => setIsProjectSaved(false), 3000);
      },
    });
  };

  const handleExport = () => {
    setIsExporting(true);
    setExportProgress(0);
    const interval = setInterval(() => {
      setExportProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsExporting(false);
            alert(`Gabarito exportado com sucesso para ${exportFormat}!`);
          }, 400);
          return 100;
        }
        return prev + 10;
      });
    }, 150);
  };

  const handleResetAll = () => {
    ResetarCores();
    ['capo', 'traseira', 'porta_direita', 'porta_esquerda', 'teto'].forEach(resetarPeca);
  };

  const corAtual = cores[groupKey];

  return (
    <div className="bg-[#080808] text-[#e8e6e3] h-screen flex flex-col font-sans overflow-hidden">

      {/* Topbar */}
      <header className="h-[52px] bg-[#0d0d0d] border-b border-white/[0.06] flex items-center justify-between px-5 shrink-0 z-50">
        <div className="flex items-center gap-6">
          <button onClick={() => setView('landing')} className="flex items-center gap-2">
            <div className="w-6 h-6 bg-[#F27D26] rounded-[4px] flex items-center justify-center text-[10px] font-black text-black"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}>G6</div>
            <span className="text-[13px] font-bold tracking-[0.1em] text-white"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}>GUARA SIX</span>
          </button>

          <nav className="hidden lg:flex">
            {['3D Studio', 'Dashboard'].map((tab, i) => (
              <button
                key={tab}
                onClick={() => i === 1 && setView('dashboard')}
                className={`text-[12px] px-4 py-1.5 relative transition-colors tracking-[0.04em] ${i === 0 ? 'text-[#F27D26]' : 'text-zinc-500 hover:text-zinc-200'}`}
              >
                {tab}
                {i === 0 && <span className="absolute bottom-0 left-4 right-4 h-px bg-[#F27D26]" />}
              </button>
            ))}
          </nav>
        </div>

        <AnimatePresence>
          {isProjectSaved && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px] font-semibold rounded-full tracking-wide"
            >
              <CheckCircle className="w-3.5 h-3.5" />
              Projeto salvo com sucesso
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setView('dashboard')}
            className="flex items-center gap-1.5 text-zinc-500 hover:text-zinc-200 transition-colors text-[11px] px-3 py-1.5 rounded-lg hover:bg-white/[0.04]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Voltar
          </button>
          <button className="w-8 h-8 flex items-center justify-center text-zinc-500 hover:text-zinc-200 rounded-lg hover:bg-white/[0.04] transition-all">
            <Bell className="w-4 h-4" />
          </button>
          <button className="w-8 h-8 flex items-center justify-center text-zinc-500 hover:text-zinc-200 rounded-lg hover:bg-white/[0.04] transition-all">
            <Settings className="w-4 h-4" />
          </button>
          <button
            onClick={handleSave}
            disabled={saveProjectMutation.isPending}
            className="flex items-center gap-1.5 bg-[#F27D26] hover:opacity-90 text-black text-[11px] font-bold px-4 py-2 rounded-lg transition-opacity tracking-wider uppercase disabled:opacity-50"
          >
            {saveProjectMutation.isPending ? 'Salvando...' : 'Salvar projeto'}
          </button>
          {user && (
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#F27D26] to-amber-300 flex items-center justify-center text-[10px] font-bold text-black border border-white/10 ml-1">
              {(user.displayName || 'OG')[0]}
            </div>
          )}
        </div>
      </header>

      {/* Workspace */}
      <main className="flex-1 flex overflow-hidden">

        {/* Left Panel */}
        <aside className="w-[228px] bg-[#0d0d0d] border-r border-white/[0.06] flex flex-col shrink-0">
          <div className="flex-1 overflow-y-auto p-4 space-y-5">

            {/* Stepper */}
            <div>
              <p className="text-[9px] text-zinc-600 tracking-[0.18em] uppercase font-semibold mb-3">Fluxo</p>
              <div className="space-y-0">
                {[
                  { n: '01', label: 'Identificação', sub: 'VW Saveiro G6 · 2024', state: 'done' },
                  { n: '02', label: 'Seleção de peça', sub: 'Escolha a área', state: 'active' },
                  { n: '03', label: 'Aplicação de arte', sub: 'Aguardando', state: 'todo' },
                ].map(({ n, label, sub, state }, i) => (
                  <div key={n} className="flex gap-3 pb-4 relative">
                    {i < 2 && <div className="absolute left-[14px] top-8 bottom-0 w-px bg-white/[0.05]" />}
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-[10px] font-bold shrink-0 ${
                      state === 'done' ? 'bg-[#F27D26]/15 text-[#F27D26] border border-[#F27D26]/25'
                      : state === 'active' ? 'bg-[#F27D26] text-black'
                      : 'bg-white/[0.04] text-zinc-600 border border-white/[0.06]'
                    }`}>{n}</div>
                    <div>
                      <p className={`text-[12px] font-semibold ${state === 'todo' ? 'text-zinc-600' : 'text-zinc-300'}`}>{label}</p>
                      <p className="text-[10px] text-zinc-600 mt-0.5">{sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Vehicle card */}
            <div className="bg-white/[0.03] border border-white/[0.07] rounded-xl p-3.5">
              <p className="text-[9px] text-[#F27D26] tracking-[0.16em] uppercase font-bold mb-1.5">Veículo carregado</p>
              <p className="text-[16px] font-bold text-white tracking-tight">{project?.name ?? 'VW SAVEIRO G6'}</p>
              <p className="text-[11px] text-zinc-500 mt-0.5">{project?.vehicleType ?? 'Pickup'} · {project?.vehicle ?? 'Saveiro'} · {project?.year ?? 2024}</p>
            </div>

            {/* Piece selector */}
            <div>
              <p className="text-[9px] text-zinc-600 tracking-[0.18em] uppercase font-semibold mb-2">Peças disponíveis</p>
              <div className="space-y-0.5">
                {VEHICLE_PIECES.map((piece) => (
                  <button
                    key={piece}
                    onClick={() => setSelectedPiece(piece)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-[12px] font-semibold transition-all text-left border ${
                      selectedPiece === piece
                        ? 'border-l-2 border-y-transparent border-r-transparent text-white pl-3'
                        : 'border-transparent text-zinc-500 hover:text-zinc-200 hover:bg-white/[0.03]'
                    }`}
                    style={selectedPiece === piece ? { borderLeftColor: '#F27D26', background: 'rgba(242,125,38,0.05)' } : {}}
                  >
                    <span>{piece}</span>
                    <ChevronRight className={`w-3.5 h-3.5 transition-colors ${selectedPiece === piece ? 'text-[#F27D26]' : 'text-zinc-700'}`} />
                  </button>
                ))}
              </div>
            </div>

          </div>

          <div className="p-3 border-t border-white/[0.06] space-y-2">
            <button
              onClick={handleResetAll}
              className="w-full py-2 flex items-center justify-center gap-2 border border-white/10 text-zinc-500 text-[11px] font-bold rounded-lg hover:text-white hover:bg-white/[0.04] transition-all tracking-wider uppercase"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Resetar Tudo
            </button>
            <button
              onClick={() => alert('Enterprise: plotadoras, heatmeters e sync em tempo real.')}
              className="w-full py-2.5 flex items-center justify-center gap-2 border border-[#F27D26]/25 bg-[#F27D26]/05 text-[#F27D26] text-[11px] font-bold rounded-lg hover:bg-[#F27D26]/10 transition-all tracking-wider uppercase"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Upgrade Enterprise
            </button>
          </div>
        </aside>

        {/* 3D Canvas */}
        <section className="flex-1 flex flex-col bg-[#070707]">
          <div className="flex-1 relative">
            {/* Grid overlay */}
            {isGridActive && (
              <div
                className="absolute inset-0 pointer-events-none z-10"
                style={{
                  backgroundImage: 'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
                  backgroundSize: '28px 28px',
                }}
              />
            )}

            {/* HUD corners */}
            {['top-0 left-0 border-l border-t', 'top-0 right-0 border-r border-t', 'bottom-0 left-0 border-l border-b', 'bottom-0 right-0 border-r border-b'].map((cls, i) => (
              <div key={i} className={`absolute w-4 h-4 m-3 border-white/10 z-20 pointer-events-none ${cls}`} />
            ))}

            {/* HUD labels */}
            <div className="absolute top-3 left-4 z-20 pointer-events-none">
              <span className="text-[9px] text-zinc-700 tracking-[0.14em] uppercase font-semibold">G6_SYS · ONLINE</span>
            </div>
            <div className="absolute bottom-3 right-4 z-20 pointer-events-none">
              <span className="text-[9px] text-zinc-700 tracking-[0.14em] uppercase">3D · ORBIT</span>
            </div>

            {/* Selected piece badge */}
            <div className="absolute top-3 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-black/80 border border-[#F27D26]/25 rounded-full text-[9px] text-[#F27D26] font-bold tracking-[0.12em] uppercase backdrop-blur-sm whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F27D26] animate-pulse" />
                {selectedPiece}
              </div>
            </div>

            {/* Material HUD */}
            <div className="absolute top-10 right-4 bg-black/75 border border-white/[0.07] rounded-lg p-3 w-36 backdrop-blur-sm z-20 pointer-events-none">
              <p className="text-[9px] text-zinc-600 tracking-[0.14em] uppercase font-semibold mb-2">Cor ativa</p>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full flex-shrink-0 border border-white/20"
                  style={{ backgroundColor: corAtual }} />
                <span className="text-[10px] font-semibold text-zinc-300 truncate capitalize">
                  {groupKey === 'teto' ? 'Teto' : 'Lataria'}
                </span>
              </div>
              <p className="text-[9px] text-zinc-700 mt-1 font-mono">{corAtual}</p>
            </div>

            {/* THREE.JS CANVAS */}
            <Canvas
              camera={{ position: [6, 3, 8], fov: 20 }}
              className="w-full h-full"
              style={{ width: '100%', height: '100%' }}
            >
              <ambientLight intensity={0.6} />
              <directionalLight position={[10, 10, 5]} intensity={1.2} castShadow />
              <directionalLight position={[-5, 5, -5]} intensity={0.4} />

              <Suspense fallback={<LoadingFallback />}>
                <Saveiro
                  cores={cores}
                  Clickpeca={handlePecaClick3D}
                  pecaSelecionada={PIECE_TO_3D[selectedPiece]}
                  position={[0, 0, 0]}
                />
                <ContactShadows position={[0, -0.05, 0]} opacity={0.6} scale={12} blur={3} />
                <Environment preset="city" />
              </Suspense>

              <OrbitControls
                ref={orbitRef}
                maxPolarAngle={Math.PI / 2}
                enableDamping
                dampingFactor={0.05}
              />
            </Canvas>
          </div>

          {/* Controls bar */}
          <div className="h-[50px] border-t border-white/[0.06] bg-[#0d0d0d] flex items-center justify-center gap-1">
            <button
              title="Girar (use o mouse no modelo)"
              className="w-9 h-9 flex items-center justify-center rounded-lg border border-transparent text-zinc-600 hover:text-zinc-300 hover:bg-white/[0.04] transition-all"
            >
              <RotateCw className="w-4 h-4" />
            </button>
            <button
              title="Zoom (scroll no modelo)"
              className="w-9 h-9 flex items-center justify-center rounded-lg border border-transparent text-zinc-600 hover:text-zinc-300 hover:bg-white/[0.04] transition-all"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              title="Pan (botão direito ou dois dedos)"
              className="w-9 h-9 flex items-center justify-center rounded-lg border border-transparent text-zinc-600 hover:text-zinc-300 hover:bg-white/[0.04] transition-all"
            >
              <Move className="w-4 h-4" />
            </button>
            <div className="w-px h-5 bg-white/[0.06] mx-1" />
            <button
              onClick={() => setIsGridActive(!isGridActive)}
              title="Grade"
              className={`w-9 h-9 flex items-center justify-center rounded-lg border transition-all ${
                isGridActive ? 'bg-[#F27D26]/10 border-[#F27D26]/25 text-[#F27D26]' : 'border-transparent text-zinc-600 hover:text-zinc-300 hover:bg-white/[0.04]'
              }`}
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
            <div className="w-px h-5 bg-white/[0.06] mx-1" />
            <span className="text-[9px] text-zinc-700 tracking-wider uppercase hidden sm:block">Arraste para orbitar · Scroll para zoom</span>
          </div>
        </section>

        {/* Right Panel */}
        <aside className="w-[260px] bg-[#0d0d0d] border-l border-white/[0.06] flex flex-col shrink-0">
          <div className="flex-1 overflow-y-auto p-4 space-y-5">

            {/* Color picker for selected piece */}
            <div>
              <p className="text-[9px] text-zinc-600 tracking-[0.18em] uppercase font-semibold mb-3">
                Cor da peça — <span className="text-[#F27D26]">{selectedPiece}</span>
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-3 p-3 bg-white/[0.03] rounded-xl border border-white/[0.06]">
                  <input
                    type="color"
                    value={corAtual}
                    disabled={temTextura}
                    onChange={(e) => MudarCorPeca(groupKey, e.target.value)}
                    className="w-10 h-10 rounded-lg border-0 cursor-pointer bg-transparent disabled:opacity-40 disabled:cursor-not-allowed"
                    title="Escolher cor"
                  />
                  <div>
                    <p className="text-[11px] font-semibold text-zinc-300">{temTextura ? 'Textura ativa' : 'Escolher cor'}</p>
                    <p className="text-[10px] text-zinc-600 font-mono">{corAtual}</p>
                  </div>
                </div>
                {/* Quick color presets */}
                {!temTextura && (
                  <div className="grid grid-cols-6 gap-1.5">
                    {['#E85C1A', '#1C1C1E', '#0D0D0D', '#A5B4FC', '#BC7A3E', '#FFFFFF', '#FF0000', '#00E5FF', '#22C55E', '#EF4444', '#F59E0B', '#8B5CF6'].map(hex => (
                      <button
                        key={hex}
                        onClick={() => MudarCorPeca(groupKey, hex)}
                        className="w-full aspect-square rounded-md border-[1.5px] transition-all hover:scale-110"
                        style={{
                          backgroundColor: hex,
                          borderColor: corAtual === hex ? '#F27D26' : 'rgba(255,255,255,0.08)',
                          boxShadow: corAtual === hex ? '0 0 0 2px rgba(242,125,38,0.3)' : 'none',
                        }}
                        title={hex}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Texture upload */}
            <div>
              <p className="text-[9px] text-zinc-600 tracking-[0.18em] uppercase font-semibold mb-3">Textura / Arte</p>

              {!temTextura ? (
                <label className="border-2 border-dashed border-white/[0.08] rounded-xl p-5 flex flex-col items-center gap-2 text-center cursor-pointer hover:border-[#F27D26]/35 hover:bg-[#F27D26]/02 transition-all group">
                  <CloudUpload className="w-8 h-8 text-[#F27D26] group-hover:scale-110 transition-transform" />
                  <p className="text-[12px] font-bold text-zinc-300">Carregar imagem</p>
                  <p className="text-[10px] text-zinc-600">PNG, JPG ou SVG</p>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleUploadTextura}
                  />
                </label>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-2.5 bg-[#F27D26]/08 border border-[#F27D26]/20 rounded-xl">
                    <div className="flex items-center gap-2">
                      <ImageIcon className="w-3.5 h-3.5 text-[#F27D26]" />
                      <span className="text-[11px] font-semibold text-zinc-300 truncate max-w-[120px]">Textura ativa</span>
                    </div>
                    <button
                      onClick={handleRemoveTextura}
                      className="text-[10px] text-red-400 hover:text-red-300 font-bold tracking-wider uppercase transition-colors"
                    >
                      Remover
                    </button>
                  </div>

                  {/* Texture controls */}
                  <div className="space-y-3">
                    {[
                      { label: 'Escala (Zoom)', field: 'escala' as const, min: 0.5, max: 5, step: 0.1, value: texturaAtual?.escala ?? 1.5, display: `${(texturaAtual?.escala ?? 1.5).toFixed(1)}×` },
                      { label: 'Arrastar H', field: 'offsetX' as const, min: -1, max: 1, step: 0.05, value: texturaAtual?.offset[0] ?? 0, display: `${(texturaAtual?.offset[0] ?? 0).toFixed(2)}` },
                      { label: 'Arrastar V', field: 'offsetY' as const, min: -1, max: 1, step: 0.05, value: texturaAtual?.offset[1] ?? 0, display: `${(texturaAtual?.offset[1] ?? 0).toFixed(2)}` },
                    ].map(({ label, field, min, max, step, value, display }) => (
                      <div key={field}>
                        <div className="flex justify-between mb-1.5">
                          <label className="text-[10px] text-zinc-600 uppercase tracking-[0.12em] font-semibold">{label}</label>
                          <span className="text-[10px] text-[#F27D26] font-bold">{display}</span>
                        </div>
                        <input
                          type="range"
                          min={min}
                          max={max}
                          step={step}
                          value={value}
                          onChange={(e) => handleUpdateTextura(field, parseFloat(e.target.value))}
                          className="w-full h-1 bg-white/[0.06] rounded cursor-pointer appearance-none focus:outline-none"
                          style={{ accentColor: '#F27D26' }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Export */}
            <div className="pt-4 border-t border-white/[0.06]">
              <p className="text-[9px] text-zinc-600 tracking-[0.18em] uppercase font-semibold mb-3">Exportação de corte</p>
              <select
                value={exportFormat}
                onChange={(e) => setExportFormat(e.target.value)}
                className="w-full bg-white/[0.04] border border-white/[0.08] rounded-lg p-2.5 text-[12px] text-zinc-300 focus:outline-none focus:border-[#F27D26]/40 transition-colors mb-3 appearance-none"
              >
                <option>Adobe Illustrator (.ai)</option>
                <option>Scalable Vector Graphics (.svg)</option>
                <option>High Quality Template (.pdf)</option>
                <option>Ready-to-Print EPS (.eps)</option>
              </select>

              <button
                onClick={handleExport}
                disabled={isExporting}
                className="w-full py-3 flex items-center justify-center gap-2 bg-[#F27D26] hover:opacity-90 text-black text-[12px] font-bold rounded-xl transition-opacity tracking-wider uppercase disabled:opacity-60"
              >
                <Download className="w-4 h-4" />
                Exportar gabarito
              </button>

              <AnimatePresence>
                {isExporting && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-3 space-y-1.5"
                  >
                    <div className="flex justify-between text-[10px] text-zinc-600">
                      <span>Compensando elasticidade...</span>
                      <span className="text-[#F27D26] font-bold">{exportProgress}%</span>
                    </div>
                    <div className="w-full h-1 bg-white/[0.06] rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-[#F27D26] rounded-full"
                        style={{ width: `${exportProgress}%` }}
                        transition={{ duration: 0.15 }}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </aside>

      </main>
    </div>
  );
}
