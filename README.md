# Clínica Estética DC — Site Oficial

Landing page da **Clínica Estética DC** (Dina Costa), desenvolvida com Next.js, JavaScript puro e Tailwind CSS.

---

## Stack

| Tecnologia | Uso |
|---|---|
| Next.js 14 (pages router) | Framework |
| React 18 | UI |
| Tailwind CSS 3 | Estilização |
| Google Fonts | Tipografia (Playfair Display + Inter) |

---

## Configuração local

### 1. Pré-requisitos

- Node.js 18+
- npm 9+

### 2. Instalar dependências

```bash
npm install
```

### 3. Rodar em desenvolvimento

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000)

### 4. Build para produção

```bash
npm run build
npm run start
```

---

## Estrutura de pastas

```
estetica-dina/
├── components/
│   ├── Navbar.jsx          # Navbar fixa com logo e botão WA
│   ├── Hero.jsx            # Seção principal (headline + CTA)
│   ├── Servicos.jsx        # Cards dos 4 tratamentos
│   ├── QuemSomos.jsx       # Perfil de Dina e Dra. Sara
│   ├── Galeria.jsx         # Grid de fotos (3 colunas)
│   ├── Depoimentos.jsx     # Cards de depoimentos
│   ├── CtaFinal.jsx        # Faixa final com CTA
│   ├── Footer.jsx          # Rodapé completo
│   └── WhatsAppButton.jsx  # Botão flutuante fixo
├── hooks/
│   └── useScrollAnimation.js  # Hook IntersectionObserver
├── pages/
│   ├── _app.jsx
│   ├── _document.jsx       # Google Fonts + meta base
│   └── index.jsx           # Página única
├── public/
│   └── gallery/            # Coloque aqui as fotos reais
├── styles/
│   └── globals.css         # Tailwind + animações CSS
├── .gitignore
├── next.config.js
├── package.json
├── postcss.config.js
└── tailwind.config.js
```

---

## Adicionar fotos reais

### Foto da Dina (hero)

Em `components/Hero.jsx`, substitua o bloco placeholder pelo:

```jsx
import Image from 'next/image'

<Image
  src="/foto-dina.jpg"
  alt="Dina Costa – fundadora da Clínica Estética DC"
  fill
  className="object-cover rounded-3xl"
/>
```

### Fotos da equipe

Em `components/QuemSomos.jsx`, substitua o `<div>` placeholder por:

```jsx
<img
  src="/foto-dina-perfil.jpg"
  alt="Dina Maria Carreira da Costa"
  className="w-full h-64 object-cover"
/>
```

### Galeria

1. Copie as fotos para `public/gallery/` com nomes como `foto-1.jpg`, `foto-2.jpg`...
2. Em `components/Galeria.jsx`, substitua o array de placeholders por:

```jsx
const fotos = [
  '/gallery/foto-1.jpg',
  '/gallery/foto-2.jpg',
  // ...
]
```

E no JSX:
```jsx
<img src={foto} alt={`Trabalho ${i + 1}`} className="w-full h-full object-cover" />
```

---

## Paleta de cores

| Nome | Hex |
|---|---|
| Rosa principal | `#C8837A` |
| Rosa escuro (destaque) | `#A0524A` |
| Rosa claro | `#E8B4AF` |
| Fundo quente | `#FDF6F4` |
| Texto | `#2D2D2D` |
| Texto suave | `#6B6B6B` |

---

## Deploy na Vercel

1. Faça push do projeto para o repositório GitHub (`Raneto77`)
2. Acesse [vercel.com](https://vercel.com) e importe o repositório
3. A Vercel detecta Next.js automaticamente — sem configuração extra
4. Clique em **Deploy**

O site vai ao ar em segundos. Cada push na branch `main` aciona um novo deploy.

---

## Depoimentos

Edite o array `depoimentos` em `components/Depoimentos.jsx` com os textos reais das clientes.

## WhatsApp

O número está centralizado em cada componente como `https://wa.me/5511989086868`.
Para atualizar, use busca global por `wa.me/5511989086868` e substitua.

---

**Dina Maria Carreira da Costa** · Esteticista & Fundadora  
**Dra. Sara Carreira** · CRM-SP 233271 · CRBM-SP 41389  
Rua Tenente Manoel Vicente, 87 — Santana, São Paulo  
Instagram: [@estetica_dina](https://www.instagram.com/estetica_dina)
