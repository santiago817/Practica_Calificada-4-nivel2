import React from "react";
import { Link } from "react-router-dom";

export default function CardConvert() {
  return (
    <div>
      <div className="bg-neutral-700 w-full h-10 lg:h-18 2xl:px-48 2xl:h-13 text-white flex items-center px-1">
        <h2 className="text-xl flex items-center font-semibold text-white w-full text-center px-3 lg:text-2xl">
          Popular Titles
        </h2>
      </div>

      <div className="w-full flex flex-col items-center py-12 2xl:py-30">
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5 justify-items-center mx-auto md:mx-3 2xl:mx-50 md:self-start">
          <div className="flex flex-col items-center">
            <Link
              to="/Series"
              className="relative bg-black flex w-40 h-56 sm:w-50 sm:h-70 overflow-hidden rounded-lg shadow-lg justify-center items-center"
            >
              <img
                src="/placeholder.png"
                alt="Series"
                className="w-full h-full object-cover scale-100"
              />
              <h3 className="absolute text-white text-3xl sm:text-5xl font-medium">
                SERIES
              </h3>
            </Link>
            <p className="text-black mt-2 font-semibold">Popular Series</p>
          </div>

          <div className="flex flex-col items-center">
            <Link
              to="/Movies"
              className="relative bg-black flex w-40 h-56 sm:w-50 sm:h-70 overflow-hidden rounded-lg shadow-lg justify-center items-center"
            >
              <img
                src="/placeholder.png"
                alt="Movies"
                className="w-full h-full object-cover scale-100"
              />
              <h3 className="absolute text-white text-3xl sm:text-5xl font-medium">
                MOVIES
              </h3>
            </Link>
            <p className="text-black mt-2 font-semibold">Popular Movies</p>
          </div>
        </div>
      </div>
    </div>
  );
}
