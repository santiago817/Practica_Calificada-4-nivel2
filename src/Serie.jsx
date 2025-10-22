import React, { useEffect, useRef, useState } from "react";
import fetchData from "./LoadData";

export default function Serie() {
  const fetched = useRef(false);
  const [series, setSeries] = useState([]);

  useEffect(() => {
    if (fetched.current) return;
    fetched.current = true;

    fetchData()
      .then((data) => {
        // Filtrar solo series y extraer title, url y tipo
        const seriesData = data
          .filter((item) => item.programType === "series")
          .map((item) => ({
            title: item.title,
            url: item.images?.["Poster Art"]?.url || "", // Manejo si no tiene imagen
            type: item.programType,
          }));

        setSeries(seriesData);
        console.log("Series extraídas:", seriesData);
      })
      .catch((error) => {
        console.error("Error al cargar datos:", error);
      });
  }, []);

  return (
    <div>
      {/* Barra superior */}
      <div className="bg-neutral-700 w-full h-10 lg:h-18 2xl:px-48 2xl:h-13 text-white flex items-center px-1">
        <h2 className="text-xl flex items-center font-semibold text-white w-full text-center px-3 lg:text-2xl">
          Popular Series
        </h2>
      </div>

      {/* Grid de series */}
      <div className="p-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 2xl:grid-cols-7 gap-4 justify-items-center">
        {series.map((serie, index) => (
          <div
            key={index}
            className="w-full max-w-[150px] border border-gray-300 bg-white rounded overflow-hidden shadow hover:shadow-lg transition-shadow duration-200"
          >
            {/* Contenedor de imagen con proporción 2:3 */}
            <div className="w-full aspect-[2/3] overflow-hidden bg-gray-200">
              {serie.url ? (
                <img
                  src={serie.url}
                  alt={serie.title}
                  className="w-full h-full object-cover"
                  onError={(e) => (e.target.style.display = "none")}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">
                  Sin imagen
                </div>
              )}
            </div>
            {/* Texto */}
            <div className="p-2 text-center">
              <p className="text-black text-sm font-semibold">{serie.title}</p>
              <p className="text-gray-500 text-xs">{serie.type}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
