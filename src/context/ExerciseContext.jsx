"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { CheckCircle2 } from "lucide-react";

export const ExerciseContext = createContext({});

export const useExercise = () => useContext(ExerciseContext);

const ExerciseProvider = ({ children }) => {
  const [todaysPlan, setTodaysPlan] = useState([]);
  const [saveLater, setSaveLater] = useState([]);
  const [doneIds, setDoneIds] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [toast, setToast] = useState("");
  const toastTimer = useRef(null);

  // load saved data from localStorage when the app starts
  useEffect(() => {
    try {
      const plan = JSON.parse(localStorage.getItem("fitlog-plan") || "[]");
      const saved = JSON.parse(localStorage.getItem("fitlog-saved") || "[]");
      const done = JSON.parse(localStorage.getItem("fitlog-done") || "[]");
      setTodaysPlan(plan);
      setSaveLater(saved);
      setDoneIds(done);
    } catch (e) {
      // ignore broken localStorage data
    }
    setLoaded(true);
  }, []);

  // save to localStorage whenever plan/saveLater/done changes
  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem("fitlog-plan", JSON.stringify(todaysPlan));
    localStorage.setItem("fitlog-saved", JSON.stringify(saveLater));
    localStorage.setItem("fitlog-done", JSON.stringify(doneIds));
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
