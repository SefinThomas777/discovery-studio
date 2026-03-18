import { useEffect, useRef, useState } from 'react';
import { createSession, updateSession } from '../api/client';
import useDiscoveryStore from '../store/discoveryStore';

export default function useAutoSave() {
  const [isSaving, setIsSaving] = useState(false);
  const timerRef = useRef(null);
  const store = useDiscoveryStore();
  const getFullState = useDiscoveryStore((s) => s.getFullState);
  const setSessionId = useDiscoveryStore((s) => s.setSessionId);
  const setSavedAt = useDiscoveryStore((s) => s.setSavedAt);
  const sessionId = useDiscoveryStore((s) => s.sessionId);

  const stateRef = useRef(null);
  const sessionIdRef = useRef(sessionId);

  useEffect(() => {
    sessionIdRef.current = sessionId;
  }, [sessionId]);

  const fullState = getFullState();
  const stateJSON = JSON.stringify(fullState);

  useEffect(() => {
    if (stateRef.current === stateJSON) return;
    stateRef.current = stateJSON;

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    timerRef.current = setTimeout(async () => {
      setIsSaving(true);
      try {
        const data = JSON.parse(stateJSON);
        if (!sessionIdRef.current) {
          const result = await createSession(data);
          setSessionId(result.id);
          sessionIdRef.current = result.id;
          localStorage.setItem('alaide_session_id', result.id);
        } else {
          await updateSession(sessionIdRef.current, data);
        }
        const now = new Date().toISOString();
        setSavedAt(now);
        localStorage.setItem(
          `alaide_session_${sessionIdRef.current}`,
          stateJSON
        );
      } catch (err) {
        console.error('Auto-save failed:', err);
      } finally {
        setIsSaving(false);
      }
    }, 5000);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [stateJSON, setSessionId, setSavedAt]);

  return { isSaving, savedAt: store.savedAt };
}
