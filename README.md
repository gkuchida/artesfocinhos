# Artes & Focinhos — Site Institucional e Catálogo

Site da **Artes & Focinhos**, loja de Curitiba (PR) especializada em moda pet, acessórios pet, artesanatos para casa e camisetas personalizadas e a pronta entrega.

## Tecnologias

- **React** + **Vite**
- **React Router DOM** (`react-router-dom`)
- **CSS3** (estilização modular por página/componente)
- **Supabase** (persistência do contador de visitantes)

## Funcionalidades e Páginas

- **Layout Responsivo**: Menu de navegação adaptável com botão hambúrguer para telas menores e destaque automático do link ativo conforme a página atual.
- **Início (`/`)**: Banner principal (hero) e cards de navegação para as categorias.
- **Camisetas Personalizadas (`/camisetas`)**: Explicação do passo a passo para personalização (modelagem, tecido, tamanho e envio da arte) e atalho para pronta entrega.
- **Camisetas a Pronta Entrega (`/camisetas/pronta-entrega`)**: Grade com opções tradicionais, baby look e esporte (em algodão fio 30.1 penteado e poliéster) com explicação do tecido ao clicar no card.
- **Moda Pet (`/modapet`)**: Catálogo de peças pet alimentado via JSON, com painel de detalhes e link direto para pedido via WhatsApp.
- **Acessórios Pet**: Catálogo de acessórios para pets carregado via `acessoriospet.json`.
- **Artesanatos (`/artesanatos`)**: Catálogo de itens de costura criativa e artesanatos para casa carregado via `artesanatos.json`.
- **Sobre (`/sobre`)**: Informações institucionais da loja.
- **Avaliações**: Seção/componente de avaliações de clientes.
- **Contador de Entregas**: Exibição de entregas realizadas.
- **Contador de Visitantes**: Registro e exibição de visitas ao site integrado ao **Supabase**.
- **Localizador**: Componente de localização da loja/atendimento.

## Estrutura de Pastas

```text
src/
├── acessorios/          # Página/componente de acessórios pet
├── artesanato/          # Página/componente de artesanatos
├── assets/              # Arquivos estáticos e recursos internos
├── avaliacoes/          # Avaliações de clientes
├── camisetasprontas/    # Camisetas a pronta entrega
├── contadorentregas/    # Contador de entregas
├── data/                # Bases de dados locais em JSON
│   ├── acessoriospet.json
│   ├── artesanatos.json
│   └── moda-pet.json
├── footer/              # Rodapé
├── header/              # Cabeçalho e menu responsivo
├── local/               # Localizador
├── modapet/             # Catálogo de moda pet
├── personalizadas/      # Camisetas personalizadas
├── sobre/               # Página Sobre
├── visitantes/          # Contador de visitantes (Supabase)
├── App.jsx
└── App.css
public/
└── images/