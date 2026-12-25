import React from "react";
import ExerciseGrid from "./ExerciseGrid";

const WorkoutsPage = async () => {
  const res = await fetch("https://api.abcz.workers.dev/api/fitlog");
  const exercises = await res.json();

  return (
    <section id="library" className="container mx-auto scroll-mt-24 px-4 py-10">
      <div className="mb-6">
        <h2 className="font-display text-3xl font-bold uppercase text-white">
          THE LIBRARY
        </h2>
        <p className="mt-1 text-sm text-gray-400">
          Twelve lifts covering every major muscle group.
        </p>
      </div>

      <ExerciseGrid exercises={exercises} />
    </section>
  );
};

export default WorkoutsPage;
