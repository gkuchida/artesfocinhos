import React, { useState } from 'react';
import './header.css';

export default function Header() {
  const [menuAberto, setMenuAberto] = useState(false);

  const fecharMenu = () => setMenuAberto(false);
  const pathAtual = window.location.pathname;

  const getLinkClass = (href) => {
    if (href === '/') {
      return `nav-link ${pathAtual === '/' ? 'active' : ''}`;
    }
    return `nav-link ${pathAtual.startsWith(href) ? 'active' : ''}`;
  };

  return (
    <header className="header">
      <div className="header-top">
        <div className="logo-area">
          <img src="/images/logotipo.PNG" alt="Logo Artes & Focinhos" className="logo-img" />
          <span className="logo-subtitle">
            Moda para Pet e<br />Seus Tutores
          </span>
        </div>

        <h1 className="site-title">Artes & Focinhos</h1>

        <div className="header-spacer" aria-hidden="true" />

        {/* Botão hambúrguer (só aparece em telas menores) */}
        <button
          type="button"
          className={`menu-toggle ${menuAberto ? 'is-open' : ''}`}
          onClick={() => setMenuAberto((aberto) => !aberto)}
          aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuAberto}
        >
          <span className="menu-bar" />
          <span className="menu-bar" />
          <span className="menu-bar" />
        </button>
      </div>

      <nav className={`navbar ${menuAberto ? 'is-open' : ''}`} aria-label="Menu principal">
        <a href="/" className={getLinkClass('/')} onClick={fecharMenu}>Início</a>
        <a href="/camisetas" className={getLinkClass('/camisetas')} onClick={fecharMenu}>Camisetas</a>
        <a href="/modapet" className={getLinkClass('/modapet')} onClick={fecharMenu}>Moda Pet</a>
        <a href="/artesanatos" className={getLinkClass('/artesanatos')} onClick={fecharMenu}>Artesanato</a>
        <a href="/sobre" className={getLinkClass('/sobre')} onClick={fecharMenu}>Sobre</a>
      </nav>
    </header>
  );
}