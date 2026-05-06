import React from "react";
import Gallery from "./components/Gallery";
import "./App.css";

function App() {
  return (
    <div className="app">

      <header className="hero">
        <div className="overlay">
          <h1>Protect Our Wildlife</h1>
          <p>
            Together we can preserve endangered species and protect nature for future generations.
          </p>
        </div>
      </header>

      <section className="content">
        <h2 className="section-title">Endangered Animals</h2>

        <Gallery />
      </section>

    </div>
  );
}

export default App;