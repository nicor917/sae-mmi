import { getApiBaseUrl } from '@/constants/config';
import { MOCK_SAE } from '@/services/mockSae';
import type { Sae, SaeAnnee, SaeCreateInput, SaeDomaine } from '@/types/sae';

export type ListFilters = {
  annee?: SaeAnnee | 'tous';
  domaine?: SaeDomaine | 'tous';
  familleSae?: 'tous' | '303' | '501';
  triNote?: 'desc' | 'asc' | 'aucun';
  triSae?: 'asc' | 'desc' | 'aucun';
};

let useMock = false;

function normalizeAnneeValue(raw: unknown): Sae['annee'] {
  const t = String(raw ?? '')
    .normalize('NFC')
    .replace(/\s+/g, '')
    .toUpperCase();
  if (t === 'MMI3') return 'MMI3';
  return 'MMI2';
}

function normalizeSae(raw: Record<string, unknown>): Sae {
  const n = (v: unknown): number => {
    if (typeof v === 'number' && !Number.isNaN(v)) return v;
    if (typeof v === 'string') {
      const x = parseFloat(v.replace(',', '.'));
      return Number.isNaN(x) ? 0 : x;
    }
    return 0;
  };
  const str = (v: unknown, fallback = ''): string => {
    if (typeof v === 'string') return v;
    if (v == null) return fallback;
    return String(v);
  };
  const strArr = (v: unknown): string[] => {
    if (Array.isArray(v)) return v.map((x) => str(x));
    if (typeof v === 'string' && v.trim()) return [v.trim()];
    return [];
  };
  const lienProd = raw.lienProductions;
  const lienProductions =
    Array.isArray(lienProd) ? str(lienProd[0] ?? '') : str(lienProd);

  return {
    id: str(raw.id),
    titre: str(raw.titre),
    annee: normalizeAnneeValue(raw.annee),
    semestre: str(raw.semestre),
    domaine: str(raw.domaine),
    competences: str(raw.competences),
    ue: str(raw.ue),
    auteurs: strArr(raw.auteurs).length ? strArr(raw.auteurs) : ['—'],
    dateDebut: str(raw.dateDebut),
    dateFin: str(raw.dateFin),
    noteObtenue: n(raw.noteObtenue),
    tauxReussite: n(raw.tauxReussite),
    imagesIllustration: strArr(raw.imagesIllustration),
    lienSite: str(raw.lienSite),
    lienProductions,
  };
}

function normalizeList(data: unknown): Sae[] {
  if (!Array.isArray(data)) return [];
  return data
    .filter((item): item is Record<string, unknown> => !!item && typeof item === 'object')
    .map((item) => normalizeSae(item));
}

async function parseJson(res: Response): Promise<unknown> {
  const text = await res.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

export function setUseMock(value: boolean) {
  useMock = value;
}

export function isUsingMock(): boolean {
  return useMock;
}

function applyFilters(list: Sae[], f: ListFilters): Sae[] {
  let out = [...list];
  if (f.annee && f.annee !== 'tous') {
    const want = f.annee;
    out = out.filter((s) => normalizeAnneeValue(s.annee) === want);
  }
  if (f.domaine && f.domaine !== 'tous') {
    out = out.filter((s) => s.domaine === f.domaine);
  }
  if (f.familleSae && f.familleSae !== 'tous') {
    out = out.filter((s) => {
      const code = f.familleSae;
      const titleMatch = new RegExp(`SAE\\s*${code}`, 'i').test(s.titre);
      const idMatch = s.id.toLowerCase().includes(`sae${code}`);
      return titleMatch || idMatch;
    });
  }
  if (f.triNote === 'desc') {
    out.sort((a, b) => b.noteObtenue - a.noteObtenue);
  } else if (f.triNote === 'asc') {
    out.sort((a, b) => a.noteObtenue - b.noteObtenue);
  }
  if (f.triSae === 'asc') {
    out.sort((a, b) => a.titre.localeCompare(b.titre, 'fr', { sensitivity: 'base' }));
  } else if (f.triSae === 'desc') {
    out.sort((a, b) => b.titre.localeCompare(a.titre, 'fr', { sensitivity: 'base' }));
  }
  return out;
}

export async function fetchSaeList(filters: ListFilters = {}): Promise<Sae[]> {
  const base = getApiBaseUrl();
  const url = `${base}/sae`;

  try {
    const res = await fetch(url, { headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error(`Erreur HTTP ${res.status}`);
    const json = await parseJson(res);
    useMock = false;
    const list = normalizeList(json);
    return applyFilters(list, filters);
  } catch {
    useMock = true;
    return applyFilters([...MOCK_SAE], filters);
  }
}

export async function fetchSaeById(id: string): Promise<Sae | null> {
  const base = getApiBaseUrl();
  try {
    const res = await fetch(`${base}/sae/${encodeURIComponent(id)}`, {
      headers: { Accept: 'application/json' },
    });
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`Erreur HTTP ${res.status}`);
    const json = (await parseJson(res)) as Record<string, unknown> | null;
    useMock = false;
    if (json && typeof json === 'object' && 'id' in json) return normalizeSae(json);
  } catch {
    useMock = true;
  }
  return MOCK_SAE.find((s) => s.id === id) ?? null;
}

export async function createSae(payload: SaeCreateInput): Promise<Sae> {
  const base = getApiBaseUrl();
  try {
    const res = await fetch(`${base}/sae`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`Erreur HTTP ${res.status}`);
    const json = (await parseJson(res)) as Record<string, unknown> | null;
    useMock = false;
    if (json && typeof json === 'object' && 'id' in json) return normalizeSae(json);
    return { ...payload, id: String(Date.now()) };
  } catch {
    useMock = true;
    const local: Sae = { ...payload, id: String(Date.now()) };
    MOCK_SAE.unshift(local);
    return local;
  }
}
