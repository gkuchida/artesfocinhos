import React, { useState, useEffect } from 'react';
import './personalizadas.css';

const MODELOS = [
  {
    id: 'algodao-tradicional',
    titulo: 'Camiseta Fio 30.1 Algodão Penteado',
    imagem: '/images/desenho.WEBP',
    tecido: '100% Algodão Fio 30.1 Penteado',
    resumo:
      'Fibra natural macia, respirável e com toque encorpado. Ideal para o dia a dia e para quem prefere caimento clássico sem brilho.',
    indicacao: 'Uso diário, pele sensível e estampas em DTF.',
  },
  {
    id: 'poliester-tradicional',
    titulo: 'Camiseta Poliéster',
    imagem: '/images/festiva2.WEBP',
    tecido: 'Poliéster',
    resumo:
      'Tecido sintético leve, de secagem rápida e que amassa pouco. Mantém a estrutura por mais tempo após várias lavagens.',
    indicacao: 'Estampas vivas (sublimação/DTF) e quem busca praticidade.',
  },
  {
    id: 'babylook-algodao',
    titulo: 'Baby look Fio 30.1 Algodão Penteado',
    imagem: '/images/maepet.png',
    tecido: '100% Algodão Fio 30.1 Penteado',
    resumo:
      'Mesmo conforto e respirabilidade do algodão penteado, porém com modelagem acinturada e mangas mais curtas.',
    indicacao: 'Caimento feminino mais ajustado com toque natural.',
  },
  {
    id: 'babylook-poliester',
    titulo: 'Baby look Poliéster',
    imagem: '/images/desenho2.WEBP',
    tecido: 'Poliéster',
    resumo:
      'Modelagem feminina leve e resistente ao encolhimento, com ótima retenção de cor e secagem rápida.',
    indicacao: 'Quem quer caimento ajustado e baixa manutenção.',
  },
  {
    id: 'esporte',
    titulo: 'Camiseta Dry Fit',
    imagem: '/images/esporte.WEBP',
    tecido: 'Malha esportiva (poliéster tecnológico)',
    resumo:
      'Pensada para transpiração e mobilidade, com trama leve que ajuda a dissipar o calor durante atividades.',
    indicacao: 'Treinos, caminhadas, calor e uso ativo.',
  },
];

export default function CamisetasProntasPage() {
  const [selecionadoId, setSelecionadoId] = useState(null);
  const [modalAberto, setModalAberto] = useState(false);
  const [medidasAberto, setMedidasAberto] = useState(false);
  const [mostrarTopo, setMostrarTopo] = useState(false);
  const [isCompacto, setIsCompacto] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 900 : false
  );

  const modeloSelecionado =
    MODELOS.find((item) => item.id === selecionadoId) || null;

  const numeroWhatsApp = '5541999218178';

  const mensagemPronta = modeloSelecionado
    ? `Olá! Tenho interesse na ${modeloSelecionado.titulo} a pronta entrega.`
    : 'Olá! Gostaria de ver as camisetas a pronta entrega da Artes & Focinhos.';
  const linkWhatsAppPronta = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagemPronta)}`;

  const mensagemPersonalizada =
    'Olá! Gostaria de fazer uma camiseta personalizada pela Artes & Focinhos.';
  const linkWhatsAppPersonalizada = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagemPersonalizada)}`;

  const toggleCard = (id) => {
    setSelecionadoId((atual) => (atual === id ? null : id));
  };

  const voltarAoTopo = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const atualizarTamanho = () => {
      setIsCompacto(window.innerWidth <= 900);
    };

    window.addEventListener('resize', atualizarTamanho, { passive: true });
    atualizarTamanho();

    return () => window.removeEventListener('resize', atualizarTamanho);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setMostrarTopo(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fecha os popups com a tecla Esc e trava a rolagem do fundo enquanto aberto
  useEffect(() => {
    const tecidoEmPopup = isCompacto && Boolean(modeloSelecionado);
    const algumAberto = modalAberto || medidasAberto || tecidoEmPopup;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setModalAberto(false);
        setMedidasAberto(false);
        setSelecionadoId(null);
      }
    };

    if (algumAberto) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [modalAberto, medidasAberto, modeloSelecionado, isCompacto]);

  return (
    <main className="prontas-container">
      <div className="prontas-content">
        <div className="prontas-top-bar">
          <button
            type="button"
            className="prontas-medidas-badge"
            onClick={() => {
              setModalAberto(false);
              setSelecionadoId(null);
              setMedidasAberto(true);
            }}
            aria-haspopup="dialog"
            aria-expanded={medidasAberto}
          >
            <span className="prontas-medidas-icon" aria-hidden="true">
              📏
            </span>
            <span>Tabela de medidas</span>
          </button>

          <h1 className="prontas-title">Camisetas Artes &amp; Focinhos</h1>
        </div>

        <p className="prontas-subtitle">
          Modelos tradicionais, baby look e dry fit a pronta entrega — ou personalizadas com a sua foto,
          arte ou frase.
          Clique em um modelo para ver os detalhes do tecido.<br />
          Para ver os modelos disponíveis a pronta entrega ou saber mais sobre personalização,
          chame no WhatsApp.
        </p>

        <div className="prontas-cta-wrapper">
          <a
            href={linkWhatsAppPronta}
            target="_blank"
            rel="noopener noreferrer"
            className="prontas-whatsapp-btn"
          >
            Pedir pelo WhatsApp
          </a>
          <button
            type="button"
            className="prontas-personalizar-btn"
            onClick={() => {
              setMedidasAberto(false);
              setSelecionadoId(null);
              setModalAberto(true);
            }}
          >
            Quero Personalizar
          </button>
        </div>

        <section className="prontas-grid" aria-label="Modelos a pronta entrega">
          {MODELOS.map((modelo) => {
            const ativo = modelo.id === selecionadoId;
            return (
              <button
                type="button"
                className={`prontas-card ${ativo ? 'is-active' : ''}`}
                key={modelo.id}
                onClick={() => toggleCard(modelo.id)}
                aria-expanded={ativo}
              >
                <div className="prontas-img-box">
                  <img
                    src={modelo.imagem}
                    alt={modelo.titulo}
                    className="prontas-img"
                  />
                </div>
                <span className="prontas-caption">{modelo.titulo}</span>
              </button>
            );
          })}
        </section>

        {/* Desktop: bloco inline abaixo da grade */}
        {modeloSelecionado && !isCompacto && (
          <aside className="prontas-tecido-box" aria-live="polite">
            <div className="prontas-tecido-header">
              <div>
                <span className="prontas-tecido-tag">
                  {modeloSelecionado.tecido}
                </span>
                <h2 className="prontas-tecido-title">
                  {modeloSelecionado.titulo}
                </h2>
              </div>
              <button
                type="button"
                className="prontas-tecido-close"
                onClick={() => setSelecionadoId(null)}
                aria-label="Fechar explicação do tecido"
              >
                ✕
              </button>
            </div>
            <p className="prontas-tecido-desc">{modeloSelecionado.resumo}</p>
            <p className="prontas-tecido-meta">
              <strong>Indicação:</strong> {modeloSelecionado.indicacao}
            </p>
          </aside>
        )}

        {/* Mobile / Tablet: popup (modal) do descritivo do tecido */}
        {modeloSelecionado && isCompacto && (
          <div
            className="modal-overlay"
            onClick={() => setSelecionadoId(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-tecido-titulo"
          >
            <div
              className="modal-content prontas-tecido-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setSelecionadoId(null)}
                aria-label="Fechar explicação do tecido"
              >
                ✕
              </button>

              <span className="prontas-tecido-tag">
                {modeloSelecionado.tecido}
              </span>
              <h2 id="modal-tecido-titulo" className="modal-title">
                {modeloSelecionado.titulo}
              </h2>

              <div className="prontas-tecido-modal-body">
                <img
                  src={modeloSelecionado.imagem}
                  alt={modeloSelecionado.titulo}
                  className="prontas-tecido-modal-img"
                />
                <div>
                  <p className="prontas-tecido-desc">{modeloSelecionado.resumo}</p>
                  <p className="prontas-tecido-meta">
                    <strong>Indicação:</strong> {modeloSelecionado.indicacao}
                  </p>
                </div>
              </div>

              <div className="modal-footer">
                <a
                  href={linkWhatsAppPronta}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="prontas-whatsapp-btn"
                >
                  Pedir este modelo no WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Popup (Modal) de Tabela de Medidas */}
      {medidasAberto && (
        <div
          className="modal-overlay modal-overlay--top"
          onClick={() => setMedidasAberto(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-medidas-titulo"
        >
          <div
            className="modal-content modal-medidas"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setMedidasAberto(false)}
              aria-label="Fechar popup"
            >
              ✕
            </button>

            <h2 id="modal-medidas-titulo" className="modal-title">
              Tabela de Medidas
            </h2>

            <img
              src="/images/medidascamisetas.jpg"
              alt="Tabela de medidas das camisetas"
              className="modal-medidas-img"
            />
          </div>
        </div>
      )}

      {/* Popup (Modal) de Personalização */}
      {modalAberto && (
        <div
          className="modal-overlay"
          onClick={() => setModalAberto(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-personalizar-titulo"
        >
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setModalAberto(false)}
              aria-label="Fechar popup"
            >
              ✕
            </button>

            <h2 id="modal-personalizar-titulo" className="modal-title">
              Como Funciona a Personalização
            </h2>
            <p className="modal-subtitle">
              Crie com a sua foto, imagem, frase ou arte exclusiva.
            </p>

            <div className="modal-body-grid">
              <div className="modal-images">
                <img
                  src="/images/arte.png"
                  alt="Exemplo de camiseta personalizada com estampa pet"
                  className="modal-img"
                />
                <img
                  src="/images/foto.PNG"
                  alt="Detalhe de camiseta personalizada Artes & Focinhos"
                  className="modal-img"
                />
              </div>

              <div className="modal-info-col">
                <ol className="modal-steps">
                  <li>
                    <strong>Escolha o modelo, tecido e tamanho:</strong>
                    <ul>
                      <li><strong>Modelagem:</strong> Camiseta tradicional ou Baby look.</li>
                      <li><strong>Tecido:</strong> Poliéster, 100% Algodão fio 30.1 penteado ou Dry Fit.</li>
                      <li><strong>Tamanho:</strong> Selecione a numeração desejada.</li>
                    </ul>
                  </li>
                  <li>
                    <strong>Envie sua ideia:</strong> Mande sua foto, desenho,
                    estampa ou conte o que você quer criar.
                  </li>
                  <li>
                    <strong>Alinhamos os detalhes:</strong> Confirmamos o tamanho
                    e a posição da estampa, o prazo de produção e o valor pelo
                    WhatsApp antes de produzir.
                  </li>
                  <li>
                    <strong>Prazo de produção:</strong> Como cada peça é feita sob
                    medida para você, pedimos uma antecedência de 1 a 2 semanas
                    para a personalização.
                  </li>
                </ol>

                <div className="modal-footer">
                  <a
                    href={linkWhatsAppPersonalizada}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="prontas-whatsapp-btn"
                  >
                    Pedir orçamento personalizado
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {mostrarTopo && (
        <button
          type="button"
          className="voltar-topo"
          onClick={voltarAoTopo}
          aria-label="Voltar ao topo"
          title="Voltar ao topo"
        >
          ↑
        </button>
      )}
    </main>
  );
}