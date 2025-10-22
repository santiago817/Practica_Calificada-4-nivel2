import React, { useEffect, useRef, useState } from "react";
import fetchData from "./LoadData";

export default function Movie() {
  const fetched = useRef(false);
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    if (fetched.current) return;
    fetched.current = true;

    fetchData()
      .then((data) => {
        const movieData = data
          .filter((item) => item.programType === "movie")
          .map((item) => ({
            title: item.title,
            url: item.images?.["Poster Art"]?.url || "",
            type: item.programType,
          }));

        setMovies(movieData);
        console.log("Películas cargadas:", movieData);
      })
      .catch((error) => {
        console.error("Error al cargar datos:", error);
      });
  }, []);

  return (
    <div>
      <div className="bg-neutral-700 w-full h-10 lg:h-18 2xl:px-48 2xl:h-13 text-white flex items-center px-1">
        <h2 className="text-xl flex items-center font-semibold text-white w-full text-center px-3 lg:text-2xl">
          Popular Movies
        </h2>
      </div>

      <div className="p-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 2xl:grid-cols-7 gap-4 justify-items-center">
        {movies.map((movie, index) => (
          <div
            key={index}
            className="w-full max-w-[150px] border border-gray-300 bg-white rounded overflow-hidden shadow hover:shadow-lg transition-shadow duration-200"
          >
            <div
              className="w-full relative overflow-hidden bg-gray-200"
              style={{ paddingTop: "150%" }}
            >
              {movie.url ? (
                <img
                  src={movie.url}
                  alt={movie.title}
                  className="absolute top-0 left-0 w-full h-full object-cover"
                  onError={(e) => (e.target.style.display = "none")}
                />
              ) : (
                <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center text-gray-400 text-xs">
                  Sin imagen
                </div>
              )}
            </div>

            <div className="p-2 text-center">
              <p className="text-black text-sm font-semibold">{movie.title}</p>
              <p className="text-gray-500 text-xs">{movie.type}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
