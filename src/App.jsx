import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./Header";
import CardConvert from "./CardConvert";
import Movie from "./Movie";
import Serie from "./Serie";
import Footer from "./Footer";

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="grow">
          <Routes>
            <Route path="/" element={<CardConvert />} />
            <Route path="/movies" element={<Movie />} />
            <Route path="/series" element={<Serie />} />{" "}
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
