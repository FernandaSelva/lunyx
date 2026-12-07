import "./Header.css";
import logoLunyx from "../assets/logo-lunyx.svg";

 export default function Header() {
  return (
    <header className="header">
      <div className="logo">
        <a href="#inicio">
        <img src={logoLunyx} alt="lunyx crochê" />
        </a>
      </div>

      <nav className="menu">
        <a href="#inicio">Início</a>
        <a href="#produtos">Produtos</a>
        <a href="#sobre">Sobre a marca</a>
        <a href="#contato">Contato</a>
      </nav>

      <div className="header-icons">
        <button type="button" aria-label="Pesquisar">
          <i className="bi bi-search"></i>
        </button>

        <button type="button" aria-label="Favoritos">
          <i className="bi bi-heart"></i>
        </button>

        <button type="button" aria-label="Carrinho">
          <i className="bi bi-cart3"></i>
        </button>
      </div>
    </header>
  );
}
