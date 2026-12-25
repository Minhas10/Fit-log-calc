"use client";

import React, { useContext } from "react";
// import { CalendarPlus } from "lucide-react";
import { ExerciseContext } from "@/context/ExerciseContext";

const ExerciseActions = ({ exercise }) => {

    const { todaysPlan, setTodaysPlan } = useContext(ExerciseContext);

    const handleAddToPlan = () => {

        const alreadyExists = todaysPlan.some(
            (item) => item.id === exercise.id
        );

        if (alreadyExists) {
            return;
        }

        setTodaysPlan([
            ...todaysPlan,
            exercise
        ]);
    };

    return (
        <button
            onClick={handleAddToPlan}
            className="flex items-center gap-2 rounded-lg bg-lime-400 px-5 py-3 text-sm font-bold text-black transition hover:bg-lime-300"
        >
            {/* <CalendarPlus size={16} /> */}

            Add to today&apos;s plan
        </button>
    );
};

export default ExerciseActions;