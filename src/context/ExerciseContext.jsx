"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { CheckCircle2 } from "lucide-react";

export const ExerciseContext = createContext({});

export const useExercise = () => useContext(ExerciseContext);

// localStorage theke data pora, na thakle faka list dibe
const loadData = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch (e) {
    return [];
  }
};

const ExerciseProvider = ({ children }) => {
  const [todaysPlan, setTodaysPlan] = useState(() => loadData("fitlog-plan"));
  const [saveLater, setSaveLater] = useState(() => loadData("fitlog-saved"));
  const [doneIds, setDoneIds] = useState(() => loadData("fitlog-done"));
  const [toast, setToast] = useState("");
  const toastTimer = useRef(null);

  // browser-e data load hoyeche kina, eta diye My Plan page loading dekhay
  const loaded = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  // plan/saveLater/done change hole localStorage-e save kore rakhi
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem("fitlog-plan", JSON.stringify(todaysPlan));
      localStorage.setItem("fitlog-saved", JSON.stringify(saveLater));
      localStorage.setItem("fitlog-done", JSON.stringify(doneIds));
    } catch (e) {
      // ignore
    }
  }, [loaded, todaysPlan, saveLater, doneIds]);

  const showToast = useCallback((message) => {
    setToast(message);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2500);
  }, []);

  const sharedData = {
    todaysPlan,
    setTodaysPlan,
    saveLater,
    setSaveLater,
    doneIds,
    setDoneIds,
    loaded,
    showToast,
  };

  return (
    <ExerciseContext.Provider value={sharedData}>
      {children}
      {toast && (
        <div className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/10 bg-[#1a1d23] px-5 py-3 text-sm font-semibold text-white shadow-2xl">
          <CheckCircle2 size={18} className="text-brand" />
          {toast}
        </div>
      )}
    </ExerciseContext.Provider>
  );
};

export default ExerciseProvider;
