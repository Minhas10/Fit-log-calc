"use client";

import React, { useMemo, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import ExerciseCard from "./ExerciseCard";

const ExerciseGrid = ({ exercises }) => {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("duration");

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();

    let list = exercises.filter((exercise) => {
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
  }, [exercises, search, sortBy]);

  return (
    <div>
      {/* Search + Sort */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <label className="flex w-full max-w-sm items-center gap-2 rounded-lg border border-white/10 bg-[#15171d] px-3 py-2.5">
          <Search size={16} className="shrink-0 text-gray-500" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or tag…"
            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
          />
        </label>

        <label className="flex items-center gap-2 text-sm">
          <span className="text-gray-400">Sort By</span>
          <span className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none rounded-lg border border-white/10 bg-[#151921] py-2.5 pl-3 pr-9 text-sm text-white outline-none"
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

      {filtered.length === 0 ? (
        <p className="py-16 text-center text-gray-400">
          No workouts found for “{search}”.
        </p>
      ) : (
        <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((exercise) => (
            <ExerciseCard key={exercise.id} exercise={exercise} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ExerciseGrid;
