import { useState } from "react";
import Header from "./components/Header";
import Categories from "./components/categorias";
import "./App.css";
import bolsasLunyx from "./assets/bolsas-home.jpg";

export default function App() {
  return (
    <>
      <Header />
      <section className="hero">
        <div className="hero-content">
          <span>FEITO À MÃO COM AMOR</span>

          <h1>Peças feitas à mão, para histórias únicas.</h1>

          <p>
            Cada ponto carrega carinho, cuidado e personalidade. Descubra peças
            de crochê feitas para acompanhar você.
          </p>

          <button>Conheça nossos produtos</button>
        </div>

        <div className="hero-image">
          <img src={bolsasLunyx} alt="Bolsas artesanais de crochê da Lunyx" />
        </div>
      </section>
      <Categories />
    </>
  );
}
