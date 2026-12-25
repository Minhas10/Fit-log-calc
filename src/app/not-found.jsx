import Link from "next/link";

const NotFound = () => {
  return (
    <div className="container mx-auto px-4 py-28 text-center">
      <p className="font-display text-7xl font-bold text-brand">404</p>
      <h1 className="mt-4 font-display text-2xl font-bold uppercase">
        Page not found
      </h1>
      <p className="mt-2 text-sm text-gray-400">
        The page you are looking for does not exist or was moved.
      </p>
      <Link
        href="/"
        className="mt-8 inline-block rounded-lg bg-brand px-6 py-3 text-sm font-bold text-black transition hover:brightness-110"
      >
        Go to workouts
      </Link>
    </div>
  );
};

export default NotFound;
