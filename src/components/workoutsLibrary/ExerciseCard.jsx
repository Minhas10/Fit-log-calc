import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Clock, Flame, Star } from "lucide-react";

const ExerciseCard = ({ exercise }) => {
  return (
    <Link href={`/workLibrary/${exercise.id}`}>
      <article className="overflow-hidden rounded-2xl border border-[#222630] bg-[#15171d] text-white transition duration-300 hover:-translate-y-1 hover:border-brand/40">
        {/* Image */}
        <div className="relative h-48 w-full">
          <Image
            src={exercise.image}
            alt={exercise.name}
            fill
            className="object-cover"
          />
        </div>

        {/* Content */}
        <div className="p-5">
          {/* Muscle Groups */}
          <div className="flex flex-wrap gap-2">
            {exercise.muscleGroups.map((muscle) => (
              <span
                key={muscle}
                className="rounded-full bg-brand px-2.5 py-1 text-[11px] font-bold uppercase text-black"
              >
                {muscle}
              </span>
            ))}
          </div>

          {/* Name */}
          <h2 className="mt-4 font-display text-lg font-bold uppercase">
            {exercise.name}
          </h2>

          {/* Equipment */}
          <p className="mt-1 text-sm text-gray-400">{exercise.equipment}</p>

          {/* Stats */}
          <div className="mt-5 flex items-center gap-5 border-t border-white/10 pt-4 text-sm text-gray-400">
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
      </article>
    </Link>
  );
};

export default ExerciseCard;
