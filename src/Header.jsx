import React from "react";

export default function Header() {
  return (
    <div className="bg-[#2b7fff] w-full h-25 2xl:h-18 2xl:px-50 text-white px-4 py-2 flex justify-between items-start sm:items-center">
      <a
        href="http://localhost:5173/"
        onClick={() => window.location.reload()}
        className="text-lg lg:text-4xl font-bold py-10 cursor-pointer"
      >
        DEMO Streaming
      </a>

      <div className="flex flex-col items-end sm:flex-row sm:items-center sm:gap-4 py-2">
        <button className="mt-2 sm:mt-0 px-13">Log in</button>
        <button className="border border-neutral-700 bg-neutral-700 py-1 px-3 lg:px-7">
          Start Your free trial
        </button>
      </div>
    </div>
  );
}
