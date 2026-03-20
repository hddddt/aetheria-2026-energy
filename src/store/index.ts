import { create } from 'zustand';
import type {
  CardData, Pattern, Experiment, Lang,
  DomainKey,
  CardInsight,
} from '../types';

// ─── ID helper ────────────────────────────────────────────────────────────────
const uid = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

// ─── App Store ────────────────────────────────────────────────────────────────
interface AppStore {
  lang: Lang;
  setLang: (lang: Lang) => void;

  // Cards
  cards: CardData[];
  createCard: (rawQuote: string, domains: DomainKey[], source?: 'text' | 'voice' | 'mixed') => string;
  updateCard: (id: string, patch: Partial<CardData>) => void;
  deleteCard: (id: string) => void;
  getCard: (id: string) => CardData | undefined;

  // Active card in CardFlow
  activeCardId: string | null;
  setActiveCardId: (id: string | null) => void;

  // Patterns
  patterns: Pattern[];
  createPattern: (cardIds: string[], expressions: {A:string;B:string;C:string}, selected: 'A'|'B'|'C') => string;
  updatePattern: (id: string, patch: Partial<Pattern>) => void;
  getPattern: (id: string) => Pattern | undefined;

  // Candidate (pending patterns)
  candidateCardIds: string[] | null;  // cards that triggered a candidate
  setCandidateCardIds: (ids: string[] | null) => void;

  // Experiments
  experiments: Experiment[];
  createExperiment: (patternId: string, actionA: string, actionB: string) => string;
  updateExperiment: (id: string, patch: Partial<Experiment>) => void;

  // UI state
  showCandidateModal: boolean;
  setShowCandidateModal: (v: boolean) => void;

  showExitWarning: boolean;
  setShowExitWarning: (v: boolean) => void;

  // User tags
  userTags: string[];
  addUserTag: (tag: string) => void;

  // Card tags map
  cardTags: Record<string, string[]>;
  addCardTag: (cardId: string, tag: string) => void;

  // Favorites
  cardFavorites: Record<string, boolean>;
  toggleFavorite: (cardId: string) => void;
}

export const useStore = create<AppStore>((set, get) => ({
  lang: 'zh',
  setLang: (lang) => set({ lang }),

  cards: [],
  createCard: (rawQuote, domains, source = 'text') => {
    const id = uid();
    const now = Date.now();
    const card: CardData = {
      id, createdAt: now, updatedAt: now,
      status: 'draft', rawQuote, domains,
      inputSource: source,
    };
    set(s => ({ cards: [...s.cards, card] }));
    return id;
  },
  updateCard: (id, patch) => {
    set(s => ({
      cards: s.cards.map(c => c.id === id ? { ...c, ...patch, updatedAt: Date.now() } : c),
    }));
  },
  deleteCard: (id) => set(s => ({ cards: s.cards.filter(c => c.id !== id) })),
  getCard: (id) => get().cards.find(c => c.id === id),

  activeCardId: null,
  setActiveCardId: (id) => set({ activeCardId: id }),

  patterns: [],
  createPattern: (cardIds, expressions, selected) => {
    const id = uid();
    const display = selected === 'A' ? expressions.A : selected === 'B' ? expressions.B : expressions.C;
    const p: Pattern = {
      id, createdAt: Date.now(), status: 'confirmed',
      expressionA: expressions.A, expressionB: expressions.B, expressionC: expressions.C,
      selectedExpression: selected,
      customName: display,
      cardIds,
    };
    set(s => ({ patterns: [...s.patterns, p] }));
    return id;
  },
  updatePattern: (id, patch) => {
    set(s => ({
      patterns: s.patterns.map(p => p.id === id ? { ...p, ...patch } : p),
    }));
  },
  getPattern: (id) => get().patterns.find(p => p.id === id),

  candidateCardIds: null,
  setCandidateCardIds: (ids) => set({ candidateCardIds: ids }),

  experiments: [],
  createExperiment: (patternId, actionA, actionB) => {
    const id = uid();
    const exp: Experiment = {
      id, patternId, createdAt: Date.now(),
      status: 'active', actionA, actionB, resultCardIds: [],
    };
    set(s => ({ experiments: [...s.experiments, exp] }));
    return id;
  },
  updateExperiment: (id, patch) => {
    set(s => ({
      experiments: s.experiments.map(e => e.id === id ? { ...e, ...patch } : e),
    }));
  },

  showCandidateModal: false,
  setShowCandidateModal: (v) => set({ showCandidateModal: v }),

  showExitWarning: false,
  setShowExitWarning: (v) => set({ showExitWarning: v }),

  userTags: [],
  addUserTag: (tag) => set(s => ({ userTags: [...new Set([...s.userTags, tag])] })),

  cardTags: {},
  addCardTag: (cardId, tag) => set(s => ({
    cardTags: {
      ...s.cardTags,
      [cardId]: [...new Set([...(s.cardTags[cardId] || []), tag])],
    },
  })),

  cardFavorites: {},
  toggleFavorite: (cardId) => set(s => ({
    cardFavorites: { ...s.cardFavorites, [cardId]: !s.cardFavorites[cardId] },
  })),
}));

// ─── AI simulation helpers ────────────────────────────────────────────────────
export function simulateCardInsight(_card: CardData): Promise<CardInsight> {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        mechanism: '你被卡住的可能不是事件本身，而是暂时无法确认它是否还值得继续投入。',
        directionA: '把注意力放回自己：你现在还想不想继续靠近这件事',
        directionB: '把这件事当成一个信号：当前的反应方式是否已经在给你信息',
      });
    }, 1800);
  });
}

export function simulateCandidateExpressions(): Promise<{A:string;B:string;C:string}> {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        A: '当事情没有明确回应时，你会先停在等待里',
        B: '你有时会把自己留在一个还没结束的位置上',
        C: '一旦对方没有给出明确反馈，你通常不会马上离开这件事',
      });
    }, 1500);
  });
}
