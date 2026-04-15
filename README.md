# News Radar

App de notícias responsivo (desktop + mobile) com tema dia/noite, filtros por
categoria, fonte e busca textual. Entrega as **5 principais manchetes** de
cada tema:

1. Finanças — Mundo
2. Finanças — Brasil
3. Indústria de Fundos — Mundo
4. Indústria de Fundos — Brasil
5. Inteligência Artificial — Mundo
6. Inteligência Artificial — Brasil
7. Neurociência

Cada card traz **imagem**, **fonte**, **data**, **resumo de ~5 linhas** e
link para a matéria original. As queries são restritas a fontes reputadas
(Reuters, Bloomberg, FT, WSJ, Valor, InfoMoney, Estadão, MIT Tech Review,
Nature etc.).

## Stack

- Next.js 14 (App Router, Server Components)
- Tailwind CSS com `darkMode: class`
- API: [GNews.io](https://gnews.io) (plano gratuito — 100 req/dia)
- Cache ISR de 15 minutos

## Rodando local

```bash
npm install
cp .env.example .env.local   # coloque sua GNEWS_API_KEY
npm run dev
```

Abra http://localhost:3000. Sem a chave, o app mostra dados de demonstração
com o mesmo layout.

## Deploy na Vercel

1. Suba este diretório para um repositório Git.
2. Importe o projeto em [vercel.com/new](https://vercel.com/new).
3. Em **Environment Variables**, adicione:
   - `GNEWS_API_KEY` = sua chave GNews
4. Deploy. A home já é SSR com revalidate de 15 min; sem builds manuais.

## Estrutura

```
app/
  layout.jsx          # tema persistente (localStorage) + SSR
  page.jsx            # busca paralela das 7 categorias
  api/news/route.js   # endpoint JSON opcional
  globals.css
components/
  Dashboard.jsx       # header, filtros, grid responsivo
  NewsCard.jsx        # cartão com imagem + resumo 5 linhas
  ThemeToggle.jsx
lib/
  categories.js       # catálogo + domínios confiáveis
  fetchNews.js        # GNews + fallback + resumo
```

## Trocar de provedor

`lib/fetchNews.js` é o único ponto de integração. Para usar NewsAPI.org,
NewsData.io ou um RSS, substitua apenas `fetchCategoryNews` mantendo o
mesmo formato de retorno.
