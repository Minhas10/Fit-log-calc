"use client";

import React from "react";
import { Bookmark, CalendarPlus, Check } from "lucide-react";
import { useExercise } from "@/context/ExerciseContext";

const ExerciseActions = ({ exercise }) => {
  const { todaysPlan, setTodaysPlan, saveLater, setSaveLater, loaded, showToast } =
    useExercise();

  const alreadyInPlan =
    loaded && todaysPlan.some((item) => item.id === exercise.id);
  const alreadySaved =
    loaded && saveLater.some((item) => item.id === exercise.id);
  const planFull = todaysPlan.length >= 5;

  const handleAddToPlan = () => {
    if (alreadyInPlan || planFull) return;
    setTodaysPlan([...todaysPlan, exercise]);
    showToast("Added to today's plan");
  };

  const handleSaveForLater = () => {
    if (alreadySaved) return;
    setSaveLater([...saveLater, exercise]);
    showToast("Saved for later");
  };

  return (
    <>
      <button
        onClick={handleAddToPlan}
        disabled={!loaded || alreadyInPlan || planFull}
        className="flex items-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-bold text-black transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {alreadyInPlan ? <Check size={16} /> : <CalendarPlus size={16} />}
        {alreadyInPlan
          ? "Added to plan"
          : planFull
            ? "Plan full (5/5)"
            : "Add to today's plan"}
      </button>

      <button
        onClick={handleSaveForLater}
        disabled={!loaded || alreadySaved}
        className="flex items-center gap-2 rounded-lg border border-[#374151] px-5 py-3 text-sm text-gray-200 transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {alreadySaved ? <Check size={16} /> : <Bookmark size={16} />}
        {alreadySaved ? "Saved" : "Save for later"}
      </button>
    </>
  );
};

export default ExerciseActions;
