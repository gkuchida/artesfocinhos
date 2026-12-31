import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import './header.css';

export default function Header() {
  const [menuAberto, setMenuAberto] = useState(false);

  const fecharMenu = () => setMenuAberto(false);

  const getNavLinkClass = ({ isActive }) =>
    `nav-link ${isActive ? 'active' : ''}`;

  return (
    <header className="header">
      <div className="header-top">
        <div className="logo-area">
          <img
            src="/images/logotipo.PNG"
            alt="Logo Artes & Focinhos"
            className="logo-img"
          />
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

      <nav
        className={`navbar ${menuAberto ? 'is-open' : ''}`}
        aria-label="Menu principal"
      >
        <NavLink to="/" end className={getNavLinkClass} onClick={fecharMenu}>
          Início
        </NavLink>
        <NavLink to="/camisetas" className={getNavLinkClass} onClick={fecharMenu}>
          Camisetas
        </NavLink>
        <NavLink to="/modapet" className={getNavLinkClass} onClick={fecharMenu}>
          Moda Pet
        </NavLink>
        <NavLink to="/acessorios" className={getNavLinkClass} onClick={fecharMenu}>
          Acessórios Pet
        </NavLink>
        <NavLink to="/artesanatos" className={getNavLinkClass} onClick={fecharMenu}>
          Artesanato
        </NavLink>
        <NavLink to="/sobre" className={getNavLinkClass} onClick={fecharMenu}>
          Sobre
        </NavLink>
      </nav>
    </header>
  );
}