import { create } from 'zustand';

export type GuardianState = 'loading' | 'idle' | 'aware' | 'present' | 'selected' | 'transition' | 'reset' | 'error';
export const impactTime = 0.24;

type Court = {
  guardian: GuardianState;
  scene: 'loading' | 'ready' | 'error';
  locked: boolean;
  reduced: boolean;
  setReduced: (reduced: boolean) => void;
  ready: () => void;
  fail: () => void;
  hover: (active: boolean) => void;
  advance: (from: GuardianState, to: GuardianState) => void;
  select: () => boolean;
  clear: () => void;
  enter: () => void;
};

export const useCourt = create<Court>((set, get) => ({
  guardian: 'loading',
  scene: 'loading',
  locked: false,
  reduced: typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  setReduced: reduced => set({ reduced }),
  ready: () => set({ scene: 'ready', guardian: 'idle' }),
  fail: () => set({ scene: 'error', guardian: 'error' }),
  hover: active => set(state => {
    if (state.locked || state.scene !== 'ready') return state;
    if (active && (state.guardian === 'idle' || state.guardian === 'reset')) return { guardian: 'aware' };
    if (!active && (state.guardian === 'aware' || state.guardian === 'present')) return { guardian: 'reset' };
    return state;
  }),
  advance: (from, to) => set(state => state.guardian === from ? { guardian: to } : state),
  select: () => {
    if (get().locked) return false;
    set({ locked: true, guardian: 'selected' });
    return true;
  },
  clear: () => set(state => ({
    locked: false,
    guardian: state.scene === 'ready' ? 'idle' : state.scene === 'error' ? 'error' : 'loading',
  })),
  enter: () => set({ scene: 'loading', guardian: 'loading', locked: false }),
}));
