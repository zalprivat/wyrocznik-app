import { useEffect, useRef, useState } from 'react';
import { ANYWHERE, topicFor, type Nudge } from '../../data/agent';
import { pickOne } from '../../utils/deviceMemory';
import { useSetting } from '../../utils/settings';

const QUIET = 'arkana_agent_quiet';
const FIRST_MS = 7_000;
const SHOWN_MS = 11_000;
const PAUSE_MS = 45_000;
/** Kto już rozmawia z duchem, tego dymki nie muszą zachęcać tak często. */
const PAUSE_USED_MS = 240_000;

const today = () => new Date().toDateString();

function isQuietToday(): boolean {
  try {
    return localStorage.getItem(QUIET) === today();
  } catch {
    return false;
  }
}

/** Dymek nie wchodzi w słowo: czeka, aż skończy się pisanie, menu albo okno. */
const isBusy = (typedAt: number) =>
  document.hidden ||
  Date.now() - typedAt < FIRST_MS ||
  document.querySelector('dialog[open], .full-panel, .settings-panel, .update-toast, header [aria-expanded="true"]') !== null;

export function useNudges(path: string, isOpen: boolean, wasUsed: boolean) {
  const [nudge, setNudge] = useState<Nudge | null>(null);
  const isAllowed = useSetting('nudges');
  const [isMuted, setIsMuted] = useState(isQuietToday);
  const isQuiet = isMuted || !isAllowed;
  const told = useRef(new Set<string>());
  const isFirst = useRef(true);
  const place = useRef(path);
  useEffect(() => {
    place.current = path;
  }, [path]);

  useEffect(() => {
    if (isOpen || isQuiet) return;
    let timer = 0;
    let typedAt = 0;
    const noteTyping = () => {
      typedAt = Date.now();
    };
    document.addEventListener('input', noteTyping);
    function wait(ms: number) {
      timer = window.setTimeout(show, ms);
    }
    function show() {
      if (isBusy(typedAt)) return wait(FIRST_MS);
      const pool = [...topicFor(place.current).nudges, ...ANYWHERE.nudges];
      let fresh = pool.filter(({ text }) => !told.current.has(text));
      if (fresh.length === 0) {
        told.current.clear();
        fresh = pool;
      }
      // Najpierw zaczepki o tej części aplikacji, potem ogólne.
      const local = fresh.filter((item) => !ANYWHERE.nudges.includes(item));
      const next = pickOne(local.length > 0 ? local : fresh);
      told.current.add(next.text);
      isFirst.current = false;
      setNudge(next);
      timer = window.setTimeout(() => {
        setNudge(null);
        wait(wasUsed ? PAUSE_USED_MS : PAUSE_MS);
      }, SHOWN_MS);
    }
    wait(isFirst.current ? FIRST_MS : wasUsed ? PAUSE_USED_MS : PAUSE_MS);
    return () => {
      document.removeEventListener('input', noteTyping);
      window.clearTimeout(timer);
      setNudge(null);
    };
  }, [isOpen, isQuiet, wasUsed]);

  return {
    nudge: isOpen || isQuiet ? null : nudge,
    /** Zamknięty dymek ucisza zaczepki do końca dnia. */
    silence: () => {
      setIsMuted(true);
      try {
        localStorage.setItem(QUIET, today());
      } catch {
        // ignore storage errors
      }
    },
  };
}
