"use client";
import Link from "next/link";

interface ErrorProps {
  error: Error;
  reset: () => void;
}

const error = ({ error, reset }: ErrorProps) => {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1>Products Details Error</h1>
      <h1 className="text-4xl font-bold mb-4">Oops! Something went wrong.</h1>
      <p className="text-lg text-gray-600">{error.message}</p>

      <div className="mt-6">
        <button
          type="button"
          onClick={reset}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="ml-4 px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
};

export default error;
