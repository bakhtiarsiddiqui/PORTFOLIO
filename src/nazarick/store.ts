import { create } from 'zustand';

export type GuardianState =
  | 'loading'
  | 'idle'
  | 'aware'
  | 'present'
  | 'selected'
  | 'transition'
  | 'reset'
  | 'error';
export const impactTime = 0.24;

type Court = {
  section: string;
  choose: (section: string) => void;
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

function initialMotion() {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    return true;
  try {
    return localStorage.getItem('court.reduce') === 'true';
  } catch {
    return false;
  }
}

export const useCourt = create<Court>((set, get) => ({
  section: 'Projects',
  choose: (section) =>
    set((state) =>
      state.locked || state.section === section
        ? state
        : {
            section,
            guardian: state.scene === 'ready' ? 'idle' : state.guardian,
          },
    ),
  guardian: 'loading',
  scene: 'loading',
  locked: false,
  reduced: initialMotion(),
  setReduced: (reduced) => set({ reduced }),
  ready: () =>
    set((state) => ({
      scene: 'ready',
      guardian: state.locked ? state.guardian : 'idle',
    })),
  fail: () => set({ scene: 'error', guardian: 'error' }),
  hover: (active) =>
    set((state) => {
      if (state.locked || state.scene !== 'ready') return state;
      if (active && (state.guardian === 'idle' || state.guardian === 'reset'))
        return { guardian: 'aware' };
      if (
        !active &&
        (state.guardian === 'aware' || state.guardian === 'present')
      )
        return { guardian: 'reset' };
      return state;
    }),
  advance: (from, to) =>
    set((state) => (state.guardian === from ? { guardian: to } : state)),
  select: () => {
    if (get().locked) return false;
    set({ locked: true, guardian: 'selected' });
    return true;
  },
  clear: () =>
    set((state) => ({
      locked: false,
      guardian:
        state.scene === 'ready'
          ? 'idle'
          : state.scene === 'error'
            ? 'error'
            : 'loading',
    })),
  enter: () =>
    set({
      section: 'Projects',
      scene: 'loading',
      guardian: 'loading',
      locked: false,
    }),
}));
