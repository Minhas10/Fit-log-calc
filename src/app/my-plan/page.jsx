"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  ChevronDown,
  Clock,
  Flame,
  Search,
  Star,
  X,
} from "lucide-react";
import { useExercise } from "@/context/ExerciseContext";

const MyPlanPage = () => {
  const {
    todaysPlan,
    setTodaysPlan,
    saveLater,
    setSaveLater,
    doneIds,
    setDoneIds,
    loaded,
    showToast,
  } = useExercise();

  const [activeTab, setActiveTab] = useState("plan");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("duration");

  const totalMinutes = todaysPlan.reduce((sum, item) => sum + item.duration, 0);
  const totalCalories = todaysPlan.reduce(
    (sum, item) => sum + item.caloriesBurned,
    0
  );

  const currentList = activeTab === "plan" ? todaysPlan : saveLater;

  const filteredList = useMemo(() => {
    const query = search.trim().toLowerCase();

    let list = currentList.filter((exercise) => {
      if (!query) return true;
      return (
        exercise.name.toLowerCase().includes(query) ||
        exercise.muscleGroups.some((tag) => tag.toLowerCase().includes(query))
      );
    });

    list = [...list].sort((a, b) => {
      if (sortBy === "duration") return a.duration - b.duration;
      if (sortBy === "calories") return a.caloriesBurned - b.caloriesBurned;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });

    return list;
  }, [currentList, search, sortBy]);

  const handleRemove = (exercise) => {
    if (activeTab === "plan") {
      setTodaysPlan(todaysPlan.filter((item) => item.id !== exercise.id));
      setDoneIds(doneIds.filter((id) => id !== exercise.id));
      showToast("Removed from today's plan");
    } else {
      setSaveLater(saveLater.filter((item) => item.id !== exercise.id));
      showToast("Removed from saved");
    }
  };

  const handleMarkDone = (exercise) => {
    if (doneIds.includes(exercise.id)) return;
    setDoneIds([...doneIds, exercise.id]);
    showToast("Marked as done");
  };

  if (!loaded) {
    return (
      <div className="container mx-auto px-4 py-24 text-center text-gray-400">
        Loading workouts…
      </div>
    );
  }

  const tabClass = (tab) =>
    `rounded-lg px-4 py-2 text-sm transition ${
      activeTab === tab
        ? "bg-[#1f242d] font-bold text-white"
        : "text-gray-400 hover:text-white"
    }`;

  return (
    <div className="container mx-auto px-4 py-10">
      {/* Heading */}
      <h1 className="font-display text-3xl font-bold uppercase">MY PLAN</h1>
      <p className="mt-1 text-sm text-gray-400">
        Cap of five lifts for today. Finish them, then load more.
      </p>

      {/* Metrics summary */}
      <div className="mt-8 grid grid-cols-3 gap-4 rounded-2xl border border-white/10 bg-[#13161d] px-5 py-5 sm:px-8">
        <div>
          <p className="text-xs text-gray-400">Exercises</p>
          <p className="mt-1 font-display text-3xl font-bold text-brand sm:text-4xl">
            {todaysPlan.length}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-400">Minutes</p>
          <p className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
            {totalMinutes}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-400">Calories</p>
          <p className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
            {totalCalories}
          </p>
        </div>
      </div>

      {/* Tabs + Search + Sort */}
      <div className="mt-8 flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex rounded-xl bg-[#151921] p-1">
            <button onClick={() => setActiveTab("plan")} className={tabClass("plan")}>
              Today&apos;s Plan
            </button>
            <button
              onClick={() => setActiveTab("saved")}
              className={tabClass("saved")}
            >
              Saved
            </button>
          </div>

          <label className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#15171d] px-3 py-2">
            <Search size={15} className="shrink-0 text-gray-500" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name or tag…"
              className="w-40 bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
            />
          </label>
        </div>

        <label className="flex items-center gap-2 text-sm">
          <span className="text-gray-400">Sort By</span>
          <span className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none rounded-lg border border-[#232732] bg-[#13161d] py-2 pl-3 pr-9 text-sm text-white outline-none"
            >
              <option value="duration">Duration</option>
              <option value="calories">Calories</option>
              <option value="rating">Rating</option>
            </select>
            <ChevronDown
              size={16}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
          </span>
        </label>
      </div>

      {/* List / Empty state */}
      {currentList.length === 0 ? (
        <div className="mt-8 flex flex-col items-center rounded-xl border border-white/5 bg-[#111317]/50 px-6 py-20 text-center">
          <h2 className="font-display text-xl font-bold uppercase">
            NOTHING HERE YET
          </h2>
          <p className="mt-2 text-sm text-gray-400">
            Browse the library and add a lift to get today moving.
          </p>
          <Link
            href="/"
            className="mt-6 rounded-lg bg-brand px-5 py-3 text-sm font-bold text-black transition hover:brightness-110"
          >
            Go to workouts
          </Link>
        </div>
      ) : filteredList.length === 0 ? (
        <p className="py-16 text-center text-gray-400">
          No workouts found for “{search}”.
        </p>
      ) : (
        <div className="mt-6 space-y-4">
          {filteredList.map((exercise) => {
            const isDone = doneIds.includes(exercise.id);

            return (
              <article
                key={exercise.id}
                className="relative flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#14171e] p-4 sm:flex-row sm:items-center"
              >
                <div className="relative h-20 w-full shrink-0 overflow-hidden rounded-xl sm:w-36">
                  <Image
                    src={exercise.image}
                    alt={exercise.name}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <h2
                    className={`font-display text-base font-bold uppercase ${
                      isDone && activeTab === "plan" ? "text-gray-500 line-through" : ""
                    }`}
                  >
                    {exercise.name}
                  </h2>
                  <p className="mt-0.5 text-sm text-gray-400">{exercise.equipment}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-gray-300">
                    <span className="flex items-center gap-1.5">
                      <Clock size={14} /> {exercise.duration} min
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Flame size={14} /> {exercise.caloriesBurned} kcal
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Star size={14} /> {exercise.rating}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 sm:pr-8">
                  <Link
                    href={`/workLibrary/${exercise.id}`}
                    className="rounded-lg border border-[#374151] px-4 py-2.5 text-sm text-white transition hover:bg-white/5"
                  >
                    View Details
                  </Link>

                  {activeTab === "plan" && (
                    <button
                      onClick={() => handleMarkDone(exercise)}
                      disabled={isDone}
                      className="flex items-center gap-1.5 rounded-lg bg-brand px-4 py-2.5 text-sm font-bold text-black transition hover:brightness-110 disabled:cursor-default disabled:opacity-60"
                    >
                      <Check size={16} />
                      {isDone ? "Done" : "Mark as Done"}
                    </button>
                  )}
                </div>

                <button
                  onClick={() => handleRemove(exercise)}
                  aria-label="Remove workout"
                  className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-md text-gray-400 transition hover:bg-white/10 hover:text-white sm:right-3 sm:top-1/2 sm:-translate-y-1/2"
                >
                  <X size={16} />
                </button>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyPlanPage;
