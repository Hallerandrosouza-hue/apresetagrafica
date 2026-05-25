import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  LayoutGrid,
  List,
  Plus,
  Search,
  Bell,
  Settings,
  ChevronRight,
  Trash2,
  Edit3,
  Download,
  Home,
  FolderOpen,
  BookOpen,
  LogOut,
  Zap,
  Clock,
  CheckCircle,
  FileText,
  TrendingUp,
  ExternalLink,
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { useProjectsQuery, useSaveProjectMutation, useDeleteProjectMutation } from '../hooks/useProjects';
import { Project } from '../types';

export default function DashboardView() {
  const { user, logout, setView, setActiveProjectId } = useAppContext();
  const { data: projects = [], isLoading } = useProjectsQuery(user?.uid);
  const saveProjectMutation = useSaveProjectMutation();
  const deleteProjectMutation = useDeleteProjectMutation();

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [activeNav, setActiveNav] = useState<'projects' | 'library' | 'settings'>('projects');

  const filtered = projects.filter((p: Project) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.vehicle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const statusColors: Record<Project['status'], string> = {
    draft: 'text-amber-400 bg-amber-400/10 border-amber-400/20',
    approved: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
    exported: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
  };
  const statusLabels: Record<Project['status'], string> = {
    draft: 'Rascunho',
    approved: 'Aprovado',
    exported: 'Exportado',
  };

  const handleOpenEditor = (project: Project) => {
    setActiveProjectId(project.id);
    setView('editor');
  };

  const handleDelete = (id: string) => {
    if (!user?.uid) return;
    deleteProjectMutation.mutate({ id, userId: user.uid });
    setDeleteConfirmId(null);
  };

  const handleNewProject = () => {
    if (!user?.uid) return;
    const newProject: Project = {
      id: `proj_${Date.now()}`,
      userId: user.uid,
      name: 'Novo Projeto',
      vehicle: 'VW SAVEIRO G6',
      vehicleType: 'Pickup',
      year: 2024,
      material: 'Gloss Vinyl',
      status: 'draft',
      imageUrl: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?q=80&w=700&auto=format&fit=crop',
      scale: 1.0,
      opacity: 100,
      rotation: 0,
      artworkUrl: null,
      artworkName: null,
      updatedAt: Date.now(),
      createdAt: Date.now(),
    };
    saveProjectMutation.mutate(newProject, {
      onSuccess: () => {
        setActiveProjectId(newProject.id);
        setView('editor');
      },
    });
  };

  const draftCount = projects.filter((p: Project) => p.status === 'draft').length;
  const approvedCount = projects.filter((p: Project) => p.status === 'approved').length;
  const exportedCount = projects.filter((p: Project) => p.status === 'exported').length;

  return (
    <div className="bg-[#080808] text-[#e8e6e3] h-screen flex overflow-hidden font-sans">

      {/* Sidebar */}
      <aside className="w-[220px] bg-[#0d0d0d] border-r border-white/[0.06] flex flex-col shrink-0">

        <div className="p-5 border-b border-white/[0.06]">
          <button onClick={() => setView('landing')} className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#F27D26] rounded-lg flex items-center justify-center text-sm font-black text-black"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}>G6</div>
            <span className="font-bold tracking-[0.08em] text-white text-[15px]"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}>GUARA SIX</span>
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-0.5">
          {[
            { id: 'projects', label: 'Meus projetos', Icon: FolderOpen },
            { id: 'library', label: 'Biblioteca', Icon: BookOpen },
            { id: 'settings', label: 'Configurações', Icon: Settings },
          ].map(({ id, label, Icon }) => (
            <button
              key={id}
              onClick={() => setActiveNav(id as any)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-semibold transition-all ${
                activeNav === id
                  ? 'bg-[#F27D26]/10 text-white border border-[#F27D26]/20'
                  : 'text-zinc-500 hover:text-zinc-200 hover:bg-white/[0.03]'
              }`}
            >
              <Icon className={`w-4 h-4 ${activeNav === id ? 'text-[#F27D26]' : ''}`} />
              {label}
              {id === 'projects' && projects.length > 0 && (
                <span className="ml-auto text-[10px] bg-white/[0.06] px-2 py-0.5 rounded-full text-zinc-400">
                  {projects.length}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="p-3 border-t border-white/[0.06] space-y-3">
          <div className="px-3 py-3 bg-white/[0.03] rounded-xl border border-white/[0.06]">
            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#F27D26] to-amber-300 flex items-center justify-center text-[11px] font-bold text-black border border-white/10">
                {(user?.displayName || 'OG')[0]}
              </div>
              <div>
                <p className="text-[12px] font-bold text-white leading-tight">{user?.displayName || 'Operador'}</p>
                <p className="text-[10px] text-zinc-600 truncate max-w-[110px]">{user?.email || ''}</p>
              </div>
            </div>
          </div>

          <button
            onClick={logout}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[12px] text-zinc-500 hover:text-white hover:bg-white/[0.04] transition-all font-semibold"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sair
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 flex flex-col overflow-hidden">

        {/* Topbar */}
        <header className="h-[60px] bg-[#0d0d0d] border-b border-white/[0.06] flex items-center justify-between px-6 shrink-0">
          <div>
            <h1 className="text-[16px] font-bold text-white tracking-tight">
              {activeNav === 'projects' ? 'Meus projetos' : activeNav === 'library' ? 'Biblioteca de modelos' : 'Configurações'}
            </h1>
            <p className="text-[11px] text-zinc-600">
              {projects.length} projetos · {new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'long' })}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-600" />
              <input
                type="text"
                placeholder="Buscar projeto..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-white/[0.04] border border-white/[0.08] rounded-xl pl-9 pr-4 py-2 text-[12px] text-zinc-300 placeholder:text-zinc-700 focus:outline-none focus:border-[#F27D26]/40 transition-colors w-52"
              />
            </div>
            <button className="w-9 h-9 flex items-center justify-center text-zinc-600 hover:text-zinc-200 rounded-xl hover:bg-white/[0.04] transition-all">
              <Bell className="w-4 h-4" />
            </button>
            <button
              onClick={handleNewProject}
              disabled={saveProjectMutation.isPending}
              className="flex items-center gap-1.5 bg-[#F27D26] hover:opacity-90 text-black text-[12px] font-bold px-4 py-2 rounded-xl transition-opacity tracking-wider uppercase disabled:opacity-60"
            >
              <Plus className="w-4 h-4" />
              Novo projeto
            </button>
          </div>
        </header>

        {/* Content area */}
        <div className="flex-1 overflow-y-auto p-6">

          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Total de projetos', value: projects.length, Icon: FolderOpen, color: 'text-[#F27D26]' },
              { label: 'Em rascunho', value: draftCount, Icon: Clock, color: 'text-amber-400' },
              { label: 'Aprovados', value: approvedCount, Icon: CheckCircle, color: 'text-emerald-400' },
              { label: 'Exportados', value: exportedCount, Icon: Download, color: 'text-blue-400' },
            ].map(({ label, value, Icon, color }) => (
              <div key={label} className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-[11px] text-zinc-600 font-semibold uppercase tracking-wider">{label}</p>
                  <Icon className={`w-4 h-4 ${color}`} />
                </div>
                <p className="text-3xl font-bold text-white"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}>{value}</p>
              </div>
            ))}
          </div>

          {/* View toggle */}
          {activeNav === 'projects' && (
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-[14px] font-bold text-zinc-300 tracking-tight">
                {searchQuery ? `Resultados para "${searchQuery}"` : 'Todos os projetos'}
              </h2>
              <div className="flex items-center gap-1 bg-white/[0.03] border border-white/[0.06] rounded-xl p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-[#F27D26]/15 text-[#F27D26]' : 'text-zinc-600 hover:text-zinc-300'}`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded-lg transition-all ${viewMode === 'list' ? 'bg-[#F27D26]/15 text-[#F27D26]' : 'text-zinc-600 hover:text-zinc-300'}`}
                >
                  <List className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* Projects grid/list */}
          {activeNav === 'projects' && (
            <>
              {isLoading ? (
                <div className="flex items-center justify-center h-48 text-zinc-600">
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-8 h-8 border-2 border-[#F27D26]/30 border-t-[#F27D26] rounded-full animate-spin" />
                    <p className="text-sm">Carregando projetos...</p>
                  </div>
                </div>
              ) : filtered.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center justify-center gap-5 py-24 text-center"
                >
                  <div className="w-20 h-20 bg-white/[0.03] border border-white/[0.06] rounded-3xl flex items-center justify-center">
                    <FolderOpen className="w-8 h-8 text-zinc-700" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-zinc-400 mb-1">Nenhum projeto encontrado</h3>
                    <p className="text-sm text-zinc-600">Crie seu primeiro projeto agora</p>
                  </div>
                  <button
                    onClick={handleNewProject}
                    className="flex items-center gap-2 bg-[#F27D26] hover:opacity-90 text-black font-bold px-6 py-3 rounded-xl transition-opacity text-sm tracking-wide uppercase"
                  >
                    <Plus className="w-4 h-4" />
                    Criar projeto
                  </button>
                </motion.div>
              ) : viewMode === 'grid' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                  {filtered.map((project: Project) => (
                    <motion.div
                      key={project.id}
                      layout
                      initial={{ opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="bg-white/[0.03] border border-white/[0.06] rounded-2xl overflow-hidden group hover:border-white/[0.12] transition-all"
                    >
                      <div className="relative h-44 overflow-hidden cursor-pointer" onClick={() => handleOpenEditor(project)}>
                        <img
                          src={project.imageUrl}
                          alt={project.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 grayscale group-hover:grayscale-0"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-transparent to-transparent" />
                        <div className="absolute top-3 right-3">
                          <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${statusColors[project.status]}`}
                            style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                            {statusLabels[project.status]}
                          </span>
                        </div>
                        <div className="absolute bottom-3 left-3 right-3">
                          <p className="text-[11px] text-zinc-500 mb-0.5">{project.vehicleType}</p>
                          <p className="text-[14px] font-bold text-white truncate" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                            {project.name}
                          </p>
                        </div>
                      </div>

                      <div className="p-4 flex items-center justify-between">
                        <div>
                          <p className="text-[11px] text-zinc-600 truncate max-w-[140px]">{project.vehicle} · {project.year}</p>
                          <p className="text-[10px] text-zinc-700 mt-0.5">
                            {new Date(project.updatedAt).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => handleOpenEditor(project)}
                            className="w-8 h-8 flex items-center justify-center rounded-xl bg-[#F27D26]/10 text-[#F27D26] hover:bg-[#F27D26]/20 transition-colors"
                            title="Abrir no editor 3D"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setDeleteConfirmId(project.id)}
                            className="w-8 h-8 flex items-center justify-center rounded-xl text-zinc-600 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                            title="Excluir"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="space-y-2">
                  {filtered.map((project: Project) => (
                    <motion.div
                      key={project.id}
                      layout
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-center gap-4 p-4 bg-white/[0.03] border border-white/[0.06] rounded-xl group hover:border-white/[0.12] transition-all"
                    >
                      <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0">
                        <img src={project.imageUrl} alt="" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[13px] font-bold text-white truncate">{project.name}</p>
                        <p className="text-[11px] text-zinc-600">{project.vehicle} · {project.vehicleType} · {project.year}</p>
                      </div>
                      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border hidden sm:inline-flex ${statusColors[project.status]}`}
                        style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                        {statusLabels[project.status]}
                      </span>
                      <p className="text-[11px] text-zinc-600 hidden md:block">
                        {new Date(project.updatedAt).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })}
                      </p>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleOpenEditor(project)}
                          className="w-8 h-8 flex items-center justify-center rounded-xl text-zinc-500 hover:text-[#F27D26] hover:bg-[#F27D26]/10 transition-colors"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setDeleteConfirmId(project.id)}
                          className="w-8 h-8 flex items-center justify-center rounded-xl text-zinc-600 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </>
          )}

          {activeNav === 'library' && (
            <div className="flex flex-col items-center justify-center py-24 text-center gap-4">
              <div className="w-16 h-16 bg-white/[0.03] border border-white/[0.06] rounded-3xl flex items-center justify-center">
                <BookOpen className="w-7 h-7 text-zinc-700" />
              </div>
              <h3 className="text-lg font-bold text-zinc-400">Biblioteca em Construção</h3>
              <p className="text-sm text-zinc-600 max-w-sm">Blueprints de 50.000+ veículos globais estarão disponíveis aqui em breve.</p>
            </div>
          )}

          {activeNav === 'settings' && (
            <div className="flex flex-col items-center justify-center py-24 text-center gap-4">
              <div className="w-16 h-16 bg-white/[0.03] border border-white/[0.06] rounded-3xl flex items-center justify-center">
                <Settings className="w-7 h-7 text-zinc-700" />
              </div>
              <h3 className="text-lg font-bold text-zinc-400">Configurações em breve</h3>
              <p className="text-sm text-zinc-600 max-w-sm">Preferências de conta, faturamento e integrações serão configuráveis aqui.</p>
            </div>
          )}
        </div>
      </main>

      {/* Delete Confirm Modal */}
      <AnimatePresence>
        {deleteConfirmId && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#111] border border-white/10 rounded-2xl p-6 w-full max-w-sm shadow-2xl"
            >
              <div className="w-12 h-12 bg-red-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Trash2 className="w-6 h-6 text-red-400" />
              </div>
              <h3 className="text-lg font-bold text-white text-center mb-2">Excluir projeto</h3>
              <p className="text-sm text-zinc-500 text-center mb-6">
                Esta ação é irreversível. O projeto será permanentemente excluído.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setDeleteConfirmId(null)}
                  className="flex-1 py-2.5 border border-white/10 text-zinc-400 rounded-xl font-semibold text-sm hover:text-white hover:bg-white/[0.04] transition-all"
                >
                  Cancelar
                </button>
                <button
                  onClick={() => handleDelete(deleteConfirmId)}
                  className="flex-1 py-2.5 bg-red-500/80 hover:bg-red-500 text-white rounded-xl font-semibold text-sm transition-colors"
                >
                  Excluir
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
