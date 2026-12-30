import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bell,
  BellRing,
  Briefcase,
  Camera,
  CheckCircle2,
  Download,
  Edit3,
  ExternalLink,
  Inbox,
  LayoutDashboard,
  Lock,
  LogOut,
  MessageCircle,
  Plus,
  RotateCcw,
  Save,
  Settings,
  Trash2,
  Upload,
  Volume2,
  VolumeX,
  Wrench,
  X,
} from 'lucide-react';
import { EnquiryItem, useSiteData } from '../context/SiteDataContext';
import { DiaryMoment, ProjectItem, ProjectLink, ServiceItem } from '../data/siteData';
import { playEnquiryAlertSound } from '../utils/alertSound';

type AdminTab = 'overview' | 'projects' | 'moments' | 'services' | 'enquiries' | 'settings';

interface AdminPanelProps {
  onExit: () => void;
}

/** Compress uploaded images to keep browser storage fast & lightweight */
function compressImageFile(file: File, maxDim = 960, quality = 0.78): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image'));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width >= height) {
            height = Math.round((height / width) * maxDim);
            width = maxDim;
          } else {
            width = Math.round((width / height) * maxDim);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) return resolve(String(reader.result));
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

const EMPTY_PROJECT: ProjectItem = {
  id: '',
  title: '',
  category: 'Websites & Platforms',
  badge: 'Live Website',
  summary: '',
  description: '',
  challenge: '',
  solution: '',
  impact: [],
  deliverables: [],
  techStack: ['React', 'TypeScript'],
  image: '/images/projects/freshrush-website.jpg',
  links: [{ label: 'Visit Live', url: 'https://', kind: 'live' }],
  year: '2026',
  developer: 'Aditya Pathak',
  featured: true,
};

const EMPTY_MOMENT: DiaryMoment = {
  id: '',
  title: '',
  subtitle: 'ON THE ROAD',
  location: '',
  image: '/images/real/darjeeling-view.jpg',
  caption: '',
  objectPosition: '50% 22%',
};

const EMPTY_SERVICE: ServiceItem = {
  number: '10',
  category: 'DEVELOPMENT',
  title: '',
  description: '',
  features: ['Fast delivery', 'Mobile responsive'],
  image: '/images/diary-work-view.jpg',
  icon: 'code',
};

export const AdminPanel: React.FC<AdminPanelProps> = ({ onExit }) => {
  const {
    siteConfig,
    projects,
    diaryMoments,
    services,
    enquiries,
    adminPin,
    updateSiteConfig,
    setAdminPin,
    addProject,
    updateProject,
    deleteProject,
    addMoment,
    updateMoment,
    deleteMoment,
    addService,
    updateService,
    deleteService,
    toggleEnquiryRead,
    deleteEnquiry,
    resetAllData,
    exportJson,
    importJson,
  } = useSiteData();

  const [unlocked, setUnlocked] = useState(
    () => typeof window !== 'undefined' && window.sessionStorage.getItem('att_admin_ok') === '1'
  );
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [toast, setToast] = useState<string | null>(null);

  // Editors
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(null);
  const [isNewProject, setIsNewProject] = useState(false);
  const [projectImpactText, setProjectImpactText] = useState('');
  const [projectDeliverablesText, setProjectDeliverablesText] = useState('');
  const [projectStackText, setProjectStackText] = useState('');

  const [editingMoment, setEditingMoment] = useState<DiaryMoment | null>(null);
  const [isNewMoment, setIsNewMoment] = useState(false);

  const [editingService, setEditingService] = useState<ServiceItem | null>(null);
  const [isNewService, setIsNewService] = useState(false);
  const [serviceFeaturesText, setServiceFeaturesText] = useState('');

  const [configDraft, setConfigDraft] = useState(siteConfig);
  const [newPinDraft, setNewPinDraft] = useState(adminPin);
  const importRef = useRef<HTMLInputElement | null>(null);

  // Live enquiry alert & sound state
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [liveAlert, setLiveAlert] = useState<EnquiryItem | null>(null);
  const prevEnquiryCount = useRef<number>(enquiries.length);
  const prevTopEnquiryId = useRef<string | undefined>(enquiries[0]?.id);

  const unreadCount = useMemo(() => enquiries.filter((e) => !e.read).length, [enquiries]);

  // Trigger chime + live popup banner whenever a new enquiry arrives
  useEffect(() => {
    const newest = enquiries[0];
    if (
      unlocked &&
      newest &&
      newest.id !== prevTopEnquiryId.current &&
      enquiries.length >= prevEnquiryCount.current
    ) {
      setLiveAlert(newest);
      if (soundEnabled) playEnquiryAlertSound(0.28);
      if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
        try {
          new Notification(`New Enquiry from ${newest.name}`, {
            body: `${newest.enquiryType}${newest.service ? ` · ${newest.service}` : ''}: ${newest.message.slice(0, 80)}`,
          });
        } catch {
          // ignore notification errors
        }
      }
    }
    prevEnquiryCount.current = enquiries.length;
    prevTopEnquiryId.current = newest?.id;
  }, [enquiries, unlocked, soundEnabled]);

  const handleTestAlert = () => {
    playEnquiryAlertSound(0.28);
    if (typeof Notification !== 'undefined' && Notification.permission === 'default') {
      Notification.requestPermission().catch(() => {});
    }
    showToast('Alert sound tested!');
  };

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === adminPin) {
      setUnlocked(true);
      setPinError('');
      window.sessionStorage.setItem('att_admin_ok', '1');
    } else {
      setPinError('Incorrect passcode. Try again.');
    }
  };

  const handleLock = () => {
    setUnlocked(false);
    setPinInput('');
    window.sessionStorage.removeItem('att_admin_ok');
  };

  // --- Project helpers ---
  const openNewProject = () => {
    setIsNewProject(true);
    setEditingProject({ ...EMPTY_PROJECT, id: `proj_${Date.now()}` });
    setProjectImpactText('');
    setProjectDeliverablesText('');
    setProjectStackText('React, TypeScript, Tailwind CSS');
  };

  const openEditProject = (p: ProjectItem) => {
    setIsNewProject(false);
    setEditingProject({ ...p, links: [...p.links.map((l) => ({ ...l }))] });
    setProjectImpactText(p.impact.join('\n'));
    setProjectDeliverablesText(p.deliverables.join(', '));
    setProjectStackText(p.techStack.join(', '));
  };

  const saveProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject || !editingProject.title.trim()) return;
    const finalProject: ProjectItem = {
      ...editingProject,
      impact: projectImpactText.split('\n').map((s) => s.trim()).filter(Boolean),
      deliverables: projectDeliverablesText.split(',').map((s) => s.trim()).filter(Boolean),
      techStack: projectStackText.split(',').map((s) => s.trim()).filter(Boolean),
      links: editingProject.links.filter((l) => l.label.trim() && l.url.trim()),
    };
    if (isNewProject) addProject(finalProject);
    else updateProject(finalProject.id, finalProject);
    setEditingProject(null);
    showToast(isNewProject ? 'Project added & live!' : 'Project updated!');
  };

  const updateProjectLink = (idx: number, patch: Partial<ProjectLink>) => {
    if (!editingProject) return;
    const next = editingProject.links.map((l, i) => (i === idx ? { ...l, ...patch } : l));
    setEditingProject({ ...editingProject, links: next });
  };

  // --- Moment helpers ---
  const openNewMoment = () => {
    setIsNewMoment(true);
    setEditingMoment({ ...EMPTY_MOMENT, id: `mom_${Date.now()}` });
  };

  const openEditMoment = (m: DiaryMoment) => {
    setIsNewMoment(false);
    setEditingMoment({ ...m });
  };

  const saveMoment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMoment || !editingMoment.title.trim()) return;
    if (isNewMoment) addMoment(editingMoment);
    else updateMoment(editingMoment.id, editingMoment);
    setEditingMoment(null);
    showToast(isNewMoment ? 'Photo added to Moments!' : 'Moment updated!');
  };

  // --- Service helpers ---
  const openNewService = () => {
    setIsNewService(true);
    const nextNum = String(services.length + 1).padStart(2, '0');
    setEditingService({ ...EMPTY_SERVICE, number: nextNum });
    setServiceFeaturesText('Fast delivery, Mobile responsive');
  };

  const openEditService = (s: ServiceItem) => {
    setIsNewService(false);
    setEditingService({ ...s });
    setServiceFeaturesText(s.features.join(', '));
  };

  const saveService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService || !editingService.title.trim()) return;
    const finalService: ServiceItem = {
      ...editingService,
      features: serviceFeaturesText.split(',').map((s) => s.trim()).filter(Boolean),
    };
    if (isNewService) addService(finalService);
    else updateService(finalService.number, finalService);
    setEditingService(null);
    showToast(isNewService ? 'Service added!' : 'Service updated!');
  };

  const handleImageUpload = async (
    file: File | undefined,
    onDone: (dataUrl: string) => void
  ) => {
    if (!file) return;
    try {
      const compressed = await compressImageFile(file);
      onDone(compressed);
      showToast('Image uploaded!');
    } catch {
      showToast('Could not read image.');
    }
  };

  const handleDownloadBackup = () => {
    const blob = new Blob([exportJson()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `adityatraveltech-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup JSON downloaded!');
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const res = importJson(text);
    if (res.ok) {
      showToast('Backup restored!');
      window.location.reload();
    } else {
      showToast(res.error || 'Import failed.');
    }
  };

  // --- PIN Lock Screen ---
  if (!unlocked) {
    return (
      <div className="min-h-screen bg-obsidian-grid flex items-center justify-center px-5 py-12 text-zinc-100">
        <div className="w-full max-w-md glass-bento rounded-3xl p-7 sm:p-9 animate-fade-in">
          <div className="flex items-center justify-between mb-6">
            <div className="w-11 h-11 rounded-2xl bg-[#F5C576]/15 border border-[#F5C576]/35 flex items-center justify-center text-[#F5C576]">
              <Lock className="w-5 h-5" />
            </div>
            <button
              type="button"
              onClick={onExit}
              className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to site
            </button>
          </div>

          <p className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#F5C576] mb-2">
            // Admin Access
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">Portfolio Dashboard</h1>
          <p className="text-sm text-zinc-400 mb-6">
            Enter your admin passcode to manage projects, photos, services, enquiries, and profile info.
          </p>

          <form onSubmit={handleUnlock} className="space-y-4">
            <input
              type="password"
              inputMode="numeric"
              autoFocus
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="Enter passcode (default: 2026)"
              className="w-full min-h-[48px] rounded-xl bg-[#090B10] border border-white/[0.14] px-4 py-3 text-base text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#F5C576]"
            />
            {pinError && <p className="text-xs text-rose-400">{pinError}</p>}
            <button
              type="submit"
              className="w-full min-h-[48px] rounded-full bg-white text-[#07080B] text-sm font-semibold hover:bg-[#F5C576] transition-colors shadow-lg"
            >
              Unlock Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  const TABS: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }>; badge?: number }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'projects', label: 'Projects', icon: Briefcase, badge: projects.length },
    { id: 'moments', label: 'Photos', icon: Camera, badge: diaryMoments.length },
    { id: 'services', label: 'Services', icon: Wrench, badge: services.length },
    { id: 'enquiries', label: 'Inbox', icon: Inbox, badge: unreadCount || undefined },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#07080B] text-zinc-100">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-[#0A0C12]/95 backdrop-blur-xl border-b border-white/[0.08] px-4 sm:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#F5C576] to-[#B77D28] text-[#07080B] font-bold text-xs flex items-center justify-center shrink-0">
              AP
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white truncate">Admin Dashboard</p>
              <p className="font-mono-tech text-[10px] text-zinc-400 truncate">
                Live changes sync instantly on this browser
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setSoundEnabled((prev) => !prev);
                if (!soundEnabled) playEnquiryAlertSound(0.22);
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-full border text-xs font-medium transition-colors ${
                soundEnabled
                  ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300'
                  : 'bg-white/[0.04] border-white/[0.1] text-zinc-400'
              }`}
              title="Toggle new enquiry sound alert"
            >
              {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{soundEnabled ? 'Alert On' : 'Muted'}</span>
            </button>
            <button
              type="button"
              onClick={handleTestAlert}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#F5C576]/15 border border-[#F5C576]/35 text-[#F5C576] text-xs font-medium hover:bg-[#F5C576] hover:text-[#07080B] transition-colors"
              title="Test alert sound & enable notifications"
            >
              <Bell className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Test Bell</span>
            </button>
            <button
              type="button"
              onClick={onExit}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/[0.06] border border-white/[0.12] text-xs font-medium text-white hover:border-[#F5C576] transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">View Site</span>
            </button>
            <button
              type="button"
              onClick={handleLock}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/[0.04] border border-white/[0.1] text-xs text-zinc-400 hover:text-rose-300 transition-colors"
              aria-label="Lock admin"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6 sm:py-8">
        {/* Scrollable Tab Bar */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-6 border-b border-white/[0.07]">
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                  active
                    ? 'bg-white text-[#07080B] font-semibold shadow'
                    : 'bg-white/[0.04] text-zinc-400 border border-white/[0.08] hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{t.label}</span>
                {t.badge !== undefined && (
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono-tech ${
                      active ? 'bg-black/15 text-[#07080B]' : 'bg-[#F5C576]/20 text-[#F5C576]'
                    }`}
                  >
                    {t.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Toast */}
        {toast && (
          <div className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-emerald-500 text-[#07080B] text-xs font-semibold shadow-2xl animate-fade-in">
            <CheckCircle2 className="w-4 h-4" />
            <span>{toast}</span>
          </div>
        )}

        {/* LIVE NEW ENQUIRY ALERT BANNER */}
        {liveAlert && (
          <div className="mb-6 rounded-2xl bg-gradient-to-r from-[#F5C576]/20 via-emerald-500/15 to-[#0D1017] border border-[#F5C576]/60 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xl animate-fade-in">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-[#F5C576] text-[#07080B] flex items-center justify-center shrink-0 animate-pulse">
                <BellRing className="w-5 h-5" />
              </div>
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#F5C576]">
                  New Enquiry Received!
                </p>
                <p className="text-sm font-semibold text-white">
                  {liveAlert.name} — {liveAlert.enquiryType}
                  {liveAlert.service ? ` (${liveAlert.service})` : ''}
                </p>
                <p className="text-xs text-zinc-300 line-clamp-1 mt-0.5">{liveAlert.message}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('enquiries');
                  setLiveAlert(null);
                }}
                className="px-4 py-2 rounded-full bg-white text-[#07080B] text-xs font-semibold hover:bg-[#F5C576] transition-colors"
              >
                Open Inbox
              </button>
              <button
                type="button"
                onClick={() => setLiveAlert(null)}
                className="p-2 rounded-full bg-white/10 text-zinc-300 hover:text-white"
                aria-label="Dismiss alert"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-6 animate-fade-in">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Live Projects', value: projects.length, tab: 'projects' as AdminTab },
                { label: 'Travel Photos', value: diaryMoments.length, tab: 'moments' as AdminTab },
                { label: 'Services Listed', value: services.length, tab: 'services' as AdminTab },
                { label: 'Unread Enquiries', value: unreadCount, tab: 'enquiries' as AdminTab },
              ].map((s) => (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => setActiveTab(s.tab)}
                  className="text-left glass-bento rounded-2xl p-5 hover:-translate-y-0.5 transition-all"
                >
                  <p className="font-mono-tech text-3xl font-semibold text-white mb-1">{s.value}</p>
                  <p className="text-xs text-zinc-400">{s.label}</p>
                </button>
              ))}
            </div>

            <div className="glass-bento rounded-2xl p-6 sm:p-7">
              <h2 className="text-lg font-semibold text-white mb-4">Quick Actions</h2>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('projects');
                    openNewProject();
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#07080B] text-xs sm:text-sm font-semibold hover:bg-[#F5C576] transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  Add New Project
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('moments');
                    openNewMoment();
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.06] border border-white/[0.12] text-xs sm:text-sm font-medium text-white hover:border-[#F5C576] transition-colors"
                >
                  <Camera className="w-4 h-4 text-[#F5C576]" />
                  Upload Travel Photo
                </button>
                <button
                  type="button"
                  onClick={handleDownloadBackup}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.06] border border-white/[0.12] text-xs sm:text-sm font-medium text-white hover:border-emerald-400 transition-colors"
                >
                  <Download className="w-4 h-4 text-emerald-400" />
                  Export JSON Backup
                </button>
              </div>
              <p className="text-xs text-zinc-500 mt-5 leading-relaxed">
                Tip: Changes made in this Admin Panel are saved instantaneously in your browser (`localStorage`). Use <strong className="text-zinc-300">Export JSON Backup</strong> anytime to save or send updates back to GitHub so every visitor sees them permanently.
              </p>
            </div>
          </div>
        )}

        {/* PROJECTS TAB */}
        {activeTab === 'projects' && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-xl font-bold text-white">Manage Projects</h2>
              <button
                type="button"
                onClick={openNewProject}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#07080B] text-xs font-semibold hover:bg-[#F5C576] transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add Project
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {projects.map((p) => (
                <div key={p.id} className="glass-bento rounded-2xl overflow-hidden flex flex-col">
                  <div className="aspect-[16/10] bg-zinc-900 overflow-hidden">
                    <img src={p.image} alt={p.title} className="w-full h-full object-cover object-top" />
                  </div>
                  <div className="p-4 flex flex-col flex-1">
                    <p className="font-mono-tech text-[10px] text-[#F5C576] mb-1">{p.category}</p>
                    <h3 className="text-sm font-semibold text-white mb-1">{p.title}</h3>
                    <p className="text-xs text-zinc-400 line-clamp-2 mb-4">{p.summary}</p>
                    <div className="mt-auto flex items-center gap-2 pt-3 border-t border-white/[0.08]">
                      <button
                        type="button"
                        onClick={() => openEditProject(p)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg bg-white/[0.06] text-xs font-medium text-white hover:bg-[#F5C576] hover:text-[#07080B] transition-colors"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          deleteProject(p.id);
                          showToast('Project deleted');
                        }}
                        className="p-2 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500 hover:text-white transition-colors"
                        aria-label="Delete project"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* MOMENTS / PHOTOS TAB */}
        {activeTab === 'moments' && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-xl font-bold text-white">Manage Travel Diary Photos</h2>
              <button
                type="button"
                onClick={openNewMoment}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#07080B] text-xs font-semibold hover:bg-[#F5C576] transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add Photo
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {diaryMoments.map((m) => (
                <div key={m.id} className="glass-bento rounded-2xl overflow-hidden flex flex-col">
                  <div className="aspect-[4/5] bg-zinc-900 overflow-hidden">
                    <img
                      src={m.image}
                      alt={m.title}
                      className="w-full h-full object-cover"
                      style={{ objectPosition: m.objectPosition || '50% 22%' }}
                    />
                  </div>
                  <div className="p-3 flex flex-col flex-1">
                    <h3 className="text-xs font-semibold text-white truncate">{m.title}</h3>
                    <p className="text-[10px] text-zinc-400 truncate mb-3">{m.location}</p>
                    <div className="mt-auto flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEditMoment(m)}
                        className="flex-1 py-1.5 rounded-lg bg-white/[0.06] text-[11px] font-medium text-white hover:bg-[#F5C576] hover:text-[#07080B] transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          deleteMoment(m.id);
                          showToast('Photo removed');
                        }}
                        className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500 hover:text-white transition-colors"
                        aria-label="Delete photo"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SERVICES TAB */}
        {activeTab === 'services' && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-xl font-bold text-white">Manage Services</h2>
              <button
                type="button"
                onClick={openNewService}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#07080B] text-xs font-semibold hover:bg-[#F5C576] transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add Service
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {services.map((s) => (
                <div key={s.number} className="glass-bento rounded-2xl p-5 flex flex-col">
                  <p className="font-mono-tech text-[10px] text-[#F5C576] mb-1">
                    {s.number} · {s.category}
                  </p>
                  <h3 className="text-base font-semibold text-white mb-1.5">{s.title}</h3>
                  <p className="text-xs text-zinc-400 mb-4">{s.description}</p>
                  <div className="mt-auto flex items-center gap-2 pt-3 border-t border-white/[0.08]">
                    <button
                      type="button"
                      onClick={() => openEditService(s)}
                      className="flex-1 py-2 rounded-lg bg-white/[0.06] text-xs font-medium text-white hover:bg-[#F5C576] hover:text-[#07080B] transition-colors"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        deleteService(s.number);
                        showToast('Service removed');
                      }}
                      className="p-2 rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500 hover:text-white transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ENQUIRIES INBOX TAB */}
        {activeTab === 'enquiries' && (
          <div className="space-y-5 animate-fade-in">
            <h2 className="text-xl font-bold text-white">Client Enquiries Inbox</h2>
            {enquiries.length === 0 ? (
              <div className="glass-bento rounded-2xl p-10 text-center">
                <Inbox className="w-8 h-8 text-zinc-600 mx-auto mb-3" />
                <p className="text-sm text-zinc-400">
                  No enquiries stored yet. Whenever someone submits the Contact form on your site, it appears right here!
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {enquiries.map((e) => (
                  <div
                    key={e.id}
                    className={`glass-bento rounded-2xl p-5 border ${
                      e.read ? 'border-white/[0.06]' : 'border-[#F5C576]/45'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                      <div>
                        <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#F5C576]">
                          {e.enquiryType} {e.service ? `· ${e.service}` : ''}
                        </span>
                        <h3 className="text-base font-semibold text-white mt-0.5">{e.name}</h3>
                        <p className="text-xs text-zinc-400">
                          {e.email} {e.phone ? `· ${e.phone}` : ''} {e.company ? `· ${e.company}` : ''}
                        </p>
                      </div>
                      <span className="font-mono-tech text-[10px] text-zinc-500">
                        {new Date(e.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-sm text-zinc-300 bg-white/[0.03] rounded-xl p-3.5 mb-4">
                      {e.message}
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      {e.phone && (
                        <a
                          href={`https://wa.me/${e.phone.replace(/\D/g, '')}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-xs font-medium text-emerald-300 hover:bg-emerald-500 hover:text-black transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          WhatsApp
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => toggleEnquiryRead(e.id)}
                        className="px-3.5 py-2 rounded-full bg-white/[0.06] text-xs font-medium text-zinc-200 hover:bg-white/15"
                      >
                        {e.read ? 'Mark Unread' : 'Mark Read'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          deleteEnquiry(e.id);
                          showToast('Enquiry deleted');
                        }}
                        className="px-3.5 py-2 rounded-full bg-rose-500/10 text-xs font-medium text-rose-400 hover:bg-rose-500 hover:text-white ml-auto"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* SETTINGS TAB */}
        {activeTab === 'settings' && (
          <div className="space-y-6 max-w-3xl animate-fade-in">
            <h2 className="text-xl font-bold text-white">Profile, Contact &amp; Admin Settings</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                updateSiteConfig(configDraft);
                setAdminPin(newPinDraft);
                showToast('All settings saved live!');
              }}
              className="glass-bento rounded-2xl p-6 space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono-tech text-[10px] uppercase text-zinc-400 mb-1.5">
                    Phone Display
                  </label>
                  <input
                    type="text"
                    value={configDraft.phone}
                    onChange={(e) => setConfigDraft({ ...configDraft, phone: e.target.value })}
                    className="w-full min-h-[44px] rounded-xl bg-[#090B10] border border-white/[0.12] px-3.5 text-base sm:text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block font-mono-tech text-[10px] uppercase text-zinc-400 mb-1.5">
                    WhatsApp Number (digits w/ 91)
                  </label>
                  <input
                    type="text"
                    value={configDraft.whatsappNumber}
                    onChange={(e) =>
                      setConfigDraft({ ...configDraft, whatsappNumber: e.target.value })
                    }
                    className="w-full min-h-[44px] rounded-xl bg-[#090B10] border border-white/[0.12] px-3.5 text-base sm:text-sm text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono-tech text-[10px] uppercase text-zinc-400 mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    value={configDraft.email}
                    onChange={(e) => setConfigDraft({ ...configDraft, email: e.target.value })}
                    className="w-full min-h-[44px] rounded-xl bg-[#090B10] border border-white/[0.12] px-3.5 text-base sm:text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block font-mono-tech text-[10px] uppercase text-zinc-400 mb-1.5">
                    Instagram Handle
                  </label>
                  <input
                    type="text"
                    value={configDraft.instagramHandle}
                    onChange={(e) =>
                      setConfigDraft({
                        ...configDraft,
                        instagramHandle: e.target.value,
                        instagramUrl: `https://instagram.com/${e.target.value.replace(/^@/, '')}`,
                      })
                    }
                    className="w-full min-h-[44px] rounded-xl bg-[#090B10] border border-white/[0.12] px-3.5 text-base sm:text-sm text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono-tech text-[10px] uppercase text-zinc-400 mb-1.5">
                    Current City
                  </label>
                  <input
                    type="text"
                    value={configDraft.currentCity}
                    onChange={(e) =>
                      setConfigDraft({ ...configDraft, currentCity: e.target.value })
                    }
                    className="w-full min-h-[44px] rounded-xl bg-[#090B10] border border-white/[0.12] px-3.5 text-base sm:text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block font-mono-tech text-[10px] uppercase text-zinc-400 mb-1.5">
                    Admin Passcode
                  </label>
                  <input
                    type="text"
                    value={newPinDraft}
                    onChange={(e) => setNewPinDraft(e.target.value)}
                    className="w-full min-h-[44px] rounded-xl bg-[#090B10] border border-white/[0.12] px-3.5 text-base sm:text-sm text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono-tech text-[10px] uppercase text-zinc-400 mb-1.5">
                  Hero Portrait Image (URL or Upload)
                </label>
                <div className="flex flex-wrap gap-2">
                  <input
                    type="text"
                    value={configDraft.portraitImage}
                    onChange={(e) =>
                      setConfigDraft({ ...configDraft, portraitImage: e.target.value })
                    }
                    className="flex-1 min-w-[200px] min-h-[44px] rounded-xl bg-[#090B10] border border-white/[0.12] px-3.5 text-base sm:text-sm text-white"
                  />
                  <label className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/[0.06] border border-white/[0.14] text-xs font-medium text-white cursor-pointer hover:border-[#F5C576]">
                    <Upload className="w-3.5 h-3.5" />
                    Upload
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleImageUpload(e.target.files?.[0], (url) =>
                          setConfigDraft({ ...configDraft, portraitImage: url })
                        )
                      }
                    />
                  </label>
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#07080B] text-sm font-semibold hover:bg-[#F5C576] transition-colors"
              >
                <Save className="w-4 h-4" />
                Save Changes
              </button>
            </form>

            {/* Backup & Reset */}
            <div className="glass-bento rounded-2xl p-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleDownloadBackup}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/[0.06] border border-white/[0.12] text-xs font-medium text-white hover:border-emerald-400"
              >
                <Download className="w-4 h-4 text-emerald-400" />
                Export JSON
              </button>
              <button
                type="button"
                onClick={() => importRef.current?.click()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/[0.06] border border-white/[0.12] text-xs font-medium text-white hover:border-[#F5C576]"
              >
                <Upload className="w-4 h-4 text-[#F5C576]" />
                Import JSON
              </button>
              <input ref={importRef} type="file" accept="application/json" className="hidden" onChange={handleImportFile} />
              <button
                type="button"
                onClick={() => {
                  resetAllData();
                  showToast('Reset to original defaults!');
                  window.location.reload();
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-rose-500/10 border border-rose-500/25 text-xs font-medium text-rose-300 hover:bg-rose-500 hover:text-white ml-auto"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Defaults
              </button>
            </div>
          </div>
        )}
      </div>

      {/* PROJECT EDITOR MODAL */}
      {editingProject && (
        <div
          className="fixed inset-0 z-50 bg-black/82 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setEditingProject(null)}
        >
          <form
            onSubmit={saveProject}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90svh] overflow-y-auto rounded-2xl bg-[#0D1017] border border-white/[0.14] p-6 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
              <h3 className="text-lg font-bold text-white">
                {isNewProject ? 'Add New Project' : 'Edit Project'}
              </h3>
              <button type="button" onClick={() => setEditingProject(null)} className="text-zinc-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <input
                required
                placeholder="Project title"
                value={editingProject.title}
                onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                className="min-h-[44px] rounded-xl bg-[#090B10] border border-white/[0.12] px-3.5 text-base sm:text-sm text-white"
              />
              <select
                value={editingProject.category}
                onChange={(e) =>
                  setEditingProject({
                    ...editingProject,
                    category: e.target.value as ProjectItem['category'],
                  })
                }
                className="min-h-[44px] rounded-xl bg-[#090B10] border border-white/[0.12] px-3.5 text-base sm:text-sm text-white"
              >
                <option value="Websites & Platforms">Websites &amp; Platforms</option>
                <option value="Mobile Apps">Mobile Apps</option>
                <option value="POS & Systems">POS &amp; Systems</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <input
                placeholder="Badge (e.g. Live Website / Play Store)"
                value={editingProject.badge}
                onChange={(e) => setEditingProject({ ...editingProject, badge: e.target.value })}
                className="min-h-[44px] rounded-xl bg-[#090B10] border border-white/[0.12] px-3.5 text-base sm:text-sm text-white"
              />
              <input
                placeholder="Year (e.g. 2026)"
                value={editingProject.year}
                onChange={(e) => setEditingProject({ ...editingProject, year: e.target.value })}
                className="min-h-[44px] rounded-xl bg-[#090B10] border border-white/[0.12] px-3.5 text-base sm:text-sm text-white"
              />
            </div>

            <div>
              <label className="block font-mono-tech text-[10px] uppercase text-zinc-400 mb-1">
                Cover Image (URL or Upload)
              </label>
              <div className="flex gap-2">
                <input
                  value={editingProject.image}
                  onChange={(e) => setEditingProject({ ...editingProject, image: e.target.value })}
                  className="flex-1 min-h-[44px] rounded-xl bg-[#090B10] border border-white/[0.12] px-3.5 text-base sm:text-sm text-white"
                />
                <label className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/[0.06] border border-white/[0.14] text-xs font-medium text-white cursor-pointer hover:border-[#F5C576]">
                  <Upload className="w-3.5 h-3.5" />
                  Upload
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleImageUpload(e.target.files?.[0], (url) =>
                        setEditingProject({ ...editingProject, image: url })
                      )
                    }
                  />
                </label>
              </div>
            </div>

            <textarea
              required
              rows={2}
              placeholder="Short summary (shown on card)"
              value={editingProject.summary}
              onChange={(e) => setEditingProject({ ...editingProject, summary: e.target.value })}
              className="w-full rounded-xl bg-[#090B10] border border-white/[0.12] p-3 text-base sm:text-sm text-white"
            />
            <textarea
              rows={3}
              placeholder="Full description (shown in Details modal)"
              value={editingProject.description}
              onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
              className="w-full rounded-xl bg-[#090B10] border border-white/[0.12] p-3 text-base sm:text-sm text-white"
            />

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="font-mono-tech text-[10px] uppercase text-zinc-400">
                  Live Links / Buttons
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setEditingProject({
                      ...editingProject,
                      links: [...editingProject.links, { label: 'Open Link', url: 'https://', kind: 'live' }],
                    })
                  }
                  className="text-xs text-[#F5C576] hover:underline"
                >
                  + Add Button
                </button>
              </div>
              {editingProject.links.map((link, i) => (
                <div key={i} className="grid grid-cols-12 gap-2">
                  <input
                    placeholder="Label"
                    value={link.label}
                    onChange={(e) => updateProjectLink(i, { label: e.target.value })}
                    className="col-span-4 min-h-[40px] rounded-lg bg-[#090B10] border border-white/[0.12] px-2.5 text-xs text-white"
                  />
                  <input
                    placeholder="https://..."
                    value={link.url}
                    onChange={(e) => updateProjectLink(i, { url: e.target.value })}
                    className="col-span-5 min-h-[40px] rounded-lg bg-[#090B10] border border-white/[0.12] px-2.5 text-xs text-white"
                  />
                  <select
                    value={link.kind}
                    onChange={(e) => updateProjectLink(i, { kind: e.target.value as ProjectLink['kind'] })}
                    className="col-span-3 min-h-[40px] rounded-lg bg-[#090B10] border border-white/[0.12] px-2 text-xs text-white"
                  >
                    <option value="live">Website</option>
                    <option value="playstore">Play Store</option>
                    <option value="admin">Admin</option>
                    <option value="github">GitHub</option>
                  </select>
                </div>
              ))}
            </div>

            <input
              placeholder="Tech stack (comma separated)"
              value={projectStackText}
              onChange={(e) => setProjectStackText(e.target.value)}
              className="w-full min-h-[44px] rounded-xl bg-[#090B10] border border-white/[0.12] px-3.5 text-base sm:text-sm text-white"
            />
            <input
              placeholder="Deliverables (comma separated)"
              value={projectDeliverablesText}
              onChange={(e) => setProjectDeliverablesText(e.target.value)}
              className="w-full min-h-[44px] rounded-xl bg-[#090B10] border border-white/[0.12] px-3.5 text-base sm:text-sm text-white"
            />
            <textarea
              rows={2}
              placeholder="Key highlights (one per line)"
              value={projectImpactText}
              onChange={(e) => setProjectImpactText(e.target.value)}
              className="w-full rounded-xl bg-[#090B10] border border-white/[0.12] p-3 text-base sm:text-sm text-white"
            />

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingProject(null)}
                className="px-5 py-2.5 rounded-full bg-white/[0.06] text-xs text-zinc-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-white text-[#07080B] text-xs font-semibold hover:bg-[#F5C576]"
              >
                Save Project
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MOMENT EDITOR MODAL */}
      {editingMoment && (
        <div
          className="fixed inset-0 z-50 bg-black/82 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setEditingMoment(null)}
        >
          <form
            onSubmit={saveMoment}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl bg-[#0D1017] border border-white/[0.14] p-6 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
              <h3 className="text-lg font-bold text-white">
                {isNewMoment ? 'Add Travel Photo' : 'Edit Photo'}
              </h3>
              <button type="button" onClick={() => setEditingMoment(null)} className="text-zinc-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex gap-2">
              <input
                value={editingMoment.image}
                onChange={(e) => setEditingMoment({ ...editingMoment, image: e.target.value })}
                placeholder="Image URL or upload"
                className="flex-1 min-h-[44px] rounded-xl bg-[#090B10] border border-white/[0.12] px-3.5 text-base sm:text-sm text-white"
              />
              <label className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/[0.06] border border-white/[0.14] text-xs font-medium text-white cursor-pointer hover:border-[#F5C576]">
                <Upload className="w-3.5 h-3.5" />
                Upload
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) =>
                    handleImageUpload(e.target.files?.[0], (url) =>
                      setEditingMoment({ ...editingMoment, image: url })
                    )
                  }
                />
              </label>
            </div>

            <input
              required
              placeholder="Title (e.g. Morning in Darjeeling)"
              value={editingMoment.title}
              onChange={(e) => setEditingMoment({ ...editingMoment, title: e.target.value })}
              className="w-full min-h-[44px] rounded-xl bg-[#090B10] border border-white/[0.12] px-3.5 text-base sm:text-sm text-white"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                placeholder="Tag (e.g. SIKKIM)"
                value={editingMoment.subtitle}
                onChange={(e) => setEditingMoment({ ...editingMoment, subtitle: e.target.value })}
                className="min-h-[44px] rounded-xl bg-[#090B10] border border-white/[0.12] px-3.5 text-base sm:text-sm text-white"
              />
              <input
                placeholder="Location"
                value={editingMoment.location}
                onChange={(e) => setEditingMoment({ ...editingMoment, location: e.target.value })}
                className="min-h-[44px] rounded-xl bg-[#090B10] border border-white/[0.12] px-3.5 text-base sm:text-sm text-white"
              />
            </div>
            <textarea
              rows={2}
              placeholder="Short caption"
              value={editingMoment.caption}
              onChange={(e) => setEditingMoment({ ...editingMoment, caption: e.target.value })}
              className="w-full rounded-xl bg-[#090B10] border border-white/[0.12] p-3 text-base sm:text-sm text-white"
            />

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingMoment(null)}
                className="px-5 py-2.5 rounded-full bg-white/[0.06] text-xs text-zinc-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-white text-[#07080B] text-xs font-semibold hover:bg-[#F5C576]"
              >
                Save Photo
              </button>
            </div>
          </form>
        </div>
      )}

      {/* SERVICE EDITOR MODAL */}
      {editingService && (
        <div
          className="fixed inset-0 z-50 bg-black/82 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setEditingService(null)}
        >
          <form
            onSubmit={saveService}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl bg-[#0D1017] border border-white/[0.14] p-6 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
              <h3 className="text-lg font-bold text-white">
                {isNewService ? 'Add Service' : 'Edit Service'}
              </h3>
              <button type="button" onClick={() => setEditingService(null)} className="text-zinc-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <input
                placeholder="No."
                value={editingService.number}
                onChange={(e) => setEditingService({ ...editingService, number: e.target.value })}
                className="min-h-[44px] rounded-xl bg-[#090B10] border border-white/[0.12] px-3 text-base sm:text-sm text-white"
              />
              <input
                placeholder="Category"
                value={editingService.category}
                onChange={(e) => setEditingService({ ...editingService, category: e.target.value })}
                className="col-span-2 min-h-[44px] rounded-xl bg-[#090B10] border border-white/[0.12] px-3 text-base sm:text-sm text-white"
              />
            </div>
            <input
              required
              placeholder="Service title"
              value={editingService.title}
              onChange={(e) => setEditingService({ ...editingService, title: e.target.value })}
              className="w-full min-h-[44px] rounded-xl bg-[#090B10] border border-white/[0.12] px-3.5 text-base sm:text-sm text-white"
            />
            <textarea
              rows={2}
              placeholder="Description"
              value={editingService.description}
              onChange={(e) => setEditingService({ ...editingService, description: e.target.value })}
              className="w-full rounded-xl bg-[#090B10] border border-white/[0.12] p-3 text-base sm:text-sm text-white"
            />
            <input
              placeholder="Features (comma separated)"
              value={serviceFeaturesText}
              onChange={(e) => setServiceFeaturesText(e.target.value)}
              className="w-full min-h-[44px] rounded-xl bg-[#090B10] border border-white/[0.12] px-3.5 text-base sm:text-sm text-white"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingService(null)}
                className="px-5 py-2.5 rounded-full bg-white/[0.06] text-xs text-zinc-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-white text-[#07080B] text-xs font-semibold hover:bg-[#F5C576]"
              >
                Save Service
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
