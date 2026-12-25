import Image from "next/image";
import { ArrowDown } from "lucide-react";

const Banner = () => {
  return (
    <section className="container mx-auto px-4 py-6">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl border border-white/10 bg-[#15171d]">
        <div className="grid grid-cols-1 items-center lg:grid-cols-2">
          {/* Content */}
          <div className="px-6 py-12 sm:px-10 lg:px-16 lg:py-16">
            <p className="mb-5 text-[11px] font-bold tracking-widest text-brand">
              WORKOUT LIBRARY
            </p>

            <h1 className="font-display text-5xl font-bold uppercase leading-[1.02] text-white sm:text-6xl">
              Train with intent.
              <br />
              Log every set.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-6 text-gray-400">
              FitLog is a dark, no-nonsense gym companion: pick a lift, lock it into
              today&apos;s plan, and watch the week&apos;s work add up.
            </p>

            <a
              href="#library"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3.5 text-xs font-bold uppercase tracking-wide text-black transition hover:brightness-110"
            >
              <ArrowDown size={16} />
              Browse Workouts
            </a>
          </div>

          {/* Image */}
          <div className="flex items-center justify-center px-6 pb-10 lg:px-0 lg:pb-0">
            <Image
              src="/assets/banner.png"
              alt="Workout illustration"
              width={500}
              height={500}
              priority
              className="w-56 object-contain sm:w-72 md:w-80 lg:w-[450px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
