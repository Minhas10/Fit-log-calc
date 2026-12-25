"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { CheckCircle2 } from "lucide-react";

export const ExerciseContext = createContext({});

export const useExercise = () => useContext(ExerciseContext);

const loadData = (key) => {
  if (typeof window === "undefined") return [];
  return JSON.parse(localStorage.getItem(key)) || [];
};

const ExerciseProvider = ({ children }) => {
  const [todaysPlan, setTodaysPlan] = useState(() => loadData("fitlog-plan"));
  const [saveLater, setSaveLater] = useState(() => loadData("fitlog-saved"));
  const [doneIds, setDoneIds] = useState(() => loadData("fitlog-done"));
  const [toast, setToast] = useState("");
  const toastTimer = useRef(null);

  const loaded = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem("fitlog-plan", JSON.stringify(todaysPlan));
    localStorage.setItem("fitlog-saved", JSON.stringify(saveLater));
    localStorage.setItem("fitlog-done", JSON.stringify(doneIds));
  }, [loaded, todaysPlan, saveLater, doneIds]);

  const showToast = (message) => {
    setToast(message);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2500);
  };

  return (
    <ExerciseContext.Provider
      value={{
        todaysPlan,
        setTodaysPlan,
        saveLater,
        setSaveLater,
        doneIds,
        setDoneIds,
        loaded,
        showToast,
      }}
    >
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
