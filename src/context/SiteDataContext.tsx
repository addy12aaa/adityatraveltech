import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  DIARY_MOMENTS,
  DiaryMoment,
  PROJECTS,
  ProjectItem,
  SERVICES,
  ServiceItem,
  SITE_CONFIG,
} from '../data/siteData';

export type SiteConfigType = typeof SITE_CONFIG;

export interface EnquiryItem {
  id: string;
  enquiryType: string;
  service: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
  createdAt: string;
  read: boolean;
}

interface StoredPortfolioData {
  siteConfig: SiteConfigType;
  projects: ProjectItem[];
  diaryMoments: DiaryMoment[];
  services: ServiceItem[];
  enquiries: EnquiryItem[];
  adminPin: string;
}

const STORAGE_KEY = 'adityatraveltech_portfolio_v2';

const DEFAULT_DATA: StoredPortfolioData = {
  siteConfig: SITE_CONFIG,
  projects: PROJECTS,
  diaryMoments: DIARY_MOMENTS,
  services: SERVICES,
  enquiries: [],
  adminPin: '2026',
};

function mergeMissingDefaults<T extends { id: string }>(stored: T[], defaults: T[]): T[] {
  const existingIds = new Set(stored.map((item) => item.id));
  const missing = defaults.filter((item) => !existingIds.has(item.id));
  return missing.length > 0 ? [...stored, ...missing] : stored;
}

function loadStoredData(): StoredPortfolioData {
  if (typeof window === 'undefined') return DEFAULT_DATA;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_DATA;
    const parsed = JSON.parse(raw) as Partial<StoredPortfolioData>;
    return {
      siteConfig: { ...SITE_CONFIG, ...(parsed.siteConfig || {}) },
      projects: Array.isArray(parsed.projects)
        ? mergeMissingDefaults(parsed.projects, PROJECTS)
        : PROJECTS,
      diaryMoments: Array.isArray(parsed.diaryMoments)
        ? mergeMissingDefaults(parsed.diaryMoments, DIARY_MOMENTS)
        : DIARY_MOMENTS,
      services: Array.isArray(parsed.services) ? parsed.services : SERVICES,
      enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
      adminPin: typeof parsed.adminPin === 'string' && parsed.adminPin.trim() ? parsed.adminPin : '2026',
    };
  } catch {
    return DEFAULT_DATA;
  }
}

interface SiteDataContextValue {
  siteConfig: SiteConfigType;
  projects: ProjectItem[];
  diaryMoments: DiaryMoment[];
  services: ServiceItem[];
  enquiries: EnquiryItem[];
  adminPin: string;
  updateSiteConfig: (patch: Partial<SiteConfigType>) => void;
  setAdminPin: (pin: string) => void;
  addProject: (project: ProjectItem) => void;
  updateProject: (id: string, project: ProjectItem) => void;
  deleteProject: (id: string) => void;
  addMoment: (moment: DiaryMoment) => void;
  updateMoment: (id: string, moment: DiaryMoment) => void;
  deleteMoment: (id: string) => void;
  addService: (service: ServiceItem) => void;
  updateService: (number: string, service: ServiceItem) => void;
  deleteService: (number: string) => void;
  addEnquiry: (entry: Omit<EnquiryItem, 'id' | 'createdAt' | 'read'>) => void;
  toggleEnquiryRead: (id: string) => void;
  deleteEnquiry: (id: string) => void;
  resetAllData: () => void;
  exportJson: () => string;
  importJson: (jsonText: string) => { ok: boolean; error?: string };
}

const SiteDataContext = createContext<SiteDataContextValue | null>(null);

export const SiteDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<StoredPortfolioData>(() => loadStoredData());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore quota errors silently when large images are pasted
    }
  }, [data]);

  // Real-time cross-tab sync so /admin instantly receives new enquiries from /
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue) as Partial<StoredPortfolioData>;
          setData((prev) => ({
            siteConfig: { ...prev.siteConfig, ...(parsed.siteConfig || {}) },
            projects: Array.isArray(parsed.projects) ? parsed.projects : prev.projects,
            diaryMoments: Array.isArray(parsed.diaryMoments) ? parsed.diaryMoments : prev.diaryMoments,
            services: Array.isArray(parsed.services) ? parsed.services : prev.services,
            enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : prev.enquiries,
            adminPin:
              typeof parsed.adminPin === 'string' && parsed.adminPin.trim()
                ? parsed.adminPin
                : prev.adminPin,
          }));
        } catch {
          // ignore malformed sync
        }
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const value: SiteDataContextValue = {
    siteConfig: data.siteConfig,
    projects: data.projects,
    diaryMoments: data.diaryMoments,
    services: data.services,
    enquiries: data.enquiries,
    adminPin: data.adminPin,
    updateSiteConfig: (patch) =>
      setData((prev) => ({ ...prev, siteConfig: { ...prev.siteConfig, ...patch } })),
    setAdminPin: (pin) =>
      setData((prev) => ({ ...prev, adminPin: pin.trim() || '2026' })),
    addProject: (project) =>
      setData((prev) => ({ ...prev, projects: [project, ...prev.projects] })),
    updateProject: (id, project) =>
      setData((prev) => ({
        ...prev,
        projects: prev.projects.map((p) => (p.id === id ? project : p)),
      })),
    deleteProject: (id) =>
      setData((prev) => ({ ...prev, projects: prev.projects.filter((p) => p.id !== id) })),
    addMoment: (moment) =>
      setData((prev) => ({ ...prev, diaryMoments: [moment, ...prev.diaryMoments] })),
    updateMoment: (id, moment) =>
      setData((prev) => ({
        ...prev,
        diaryMoments: prev.diaryMoments.map((m) => (m.id === id ? moment : m)),
      })),
    deleteMoment: (id) =>
      setData((prev) => ({
        ...prev,
        diaryMoments: prev.diaryMoments.filter((m) => m.id !== id),
      })),
    addService: (service) =>
      setData((prev) => ({ ...prev, services: [...prev.services, service] })),
    updateService: (number, service) =>
      setData((prev) => ({
        ...prev,
        services: prev.services.map((s) => (s.number === number ? service : s)),
      })),
    deleteService: (number) =>
      setData((prev) => ({
        ...prev,
        services: prev.services.filter((s) => s.number !== number),
      })),
    addEnquiry: (entry) =>
      setData((prev) => ({
        ...prev,
        enquiries: [
          {
            ...entry,
            id: `enq_${Date.now()}`,
            createdAt: new Date().toISOString(),
            read: false,
          },
          ...prev.enquiries,
        ],
      })),
    toggleEnquiryRead: (id) =>
      setData((prev) => ({
        ...prev,
        enquiries: prev.enquiries.map((e) => (e.id === id ? { ...e, read: !e.read } : e)),
      })),
    deleteEnquiry: (id) =>
      setData((prev) => ({
        ...prev,
        enquiries: prev.enquiries.filter((e) => e.id !== id),
      })),
    resetAllData: () => {
      window.localStorage.removeItem(STORAGE_KEY);
      setData(DEFAULT_DATA);
    },
    exportJson: () => JSON.stringify(data, null, 2),
    importJson: (jsonText) => {
      try {
        const parsed = JSON.parse(jsonText) as Partial<StoredPortfolioData>;
        setData({
          siteConfig: { ...SITE_CONFIG, ...(parsed.siteConfig || {}) },
          projects: Array.isArray(parsed.projects) ? parsed.projects : PROJECTS,
          diaryMoments: Array.isArray(parsed.diaryMoments) ? parsed.diaryMoments : DIARY_MOMENTS,
          services: Array.isArray(parsed.services) ? parsed.services : SERVICES,
          enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
          adminPin:
            typeof parsed.adminPin === 'string' && parsed.adminPin.trim() ? parsed.adminPin : '2026',
        });
        return { ok: true };
      } catch {
        return { ok: false, error: 'Invalid JSON backup file.' };
      }
    },
  };

  return <SiteDataContext.Provider value={value}>{children}</SiteDataContext.Provider>;
};

export function useSiteData() {
  const ctx = useContext(SiteDataContext);
  if (!ctx) throw new Error('useSiteData must be used inside SiteDataProvider');
  return ctx;
}
