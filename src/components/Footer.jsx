import Image from "next/image";

const Footer = () => {
  return (
    <footer className="border-t border-white/5 bg-[#090a0d]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-8 sm:flex-row">
        <div className="flex items-center gap-2">
          <Image src="/assets/logo.png" alt="FITLOG logo" width={24} height={24} />
          <span className="font-display text-sm font-bold tracking-wide">FITLOG</span>
        </div>
        <p className="text-xs text-gray-500">
          © 2026 FitLog — Workout Library. Train hard, log honest.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
