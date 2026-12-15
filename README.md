# Élia — loja vitrine com pedido pelo WhatsApp

Loja em React + TypeScript + Tailwind (Vite). Cada **catálogo** é uma pasta em
`src/catalogos/` e vira uma vitrine com link próprio. Publicada na Vercel.

## Rodar no computador

```bash
npm install
npm run dev      # abre em http://localhost:5173
npm run build    # gera a pasta dist/ (é o que a Vercel publica)
```

## Criar um catálogo novo (o mais comum)

1. Copie a pasta `src/catalogos/_modelo` e renomeie, sem o `_` (ex.: `perfumes`).
2. Em `perfumes/index.ts`, troque `id: "_modelo"` por `id: "perfumes"` e preencha a vitrine:
   nome, `slug` (endereço `/#vitrine-perfumes`), estilo `glow` (claro) ou `noite` (escuro +18),
   cor, textos, categorias, parceira e cupom.
3. Em `perfumes/produtos.ts`, liste os produtos (ids únicos na loja toda, ex.: `pf01`).
4. Fotos: endereço `https://...` ou arquivo em `public/fotos/perfumes/` (use `"/fotos/perfumes/x.jpg"`).
5. Salve, confira com `npm run dev`, faça commit e push: a Vercel publica sozinha.

Não precisa registrar a pasta em lugar nenhum. Pastas que começam com `_` são ignoradas.

## Onde fica cada coisa

| Caminho | O que é |
|---|---|
| `src/catalogos/<pasta>/` | Um catálogo (vitrine + produtos + cupons) |
| `src/catalogos/_modelo/` | Modelo comentado para copiar |
| `src/catalogos/_fornecedores/` | Ajudantes de fornecedor (Sex Shop Atacadão: custo + margem → preço) |
| `src/catalogos/tipos.ts` | Todos os campos de vitrine e produto, explicados |
| `src/loja.ts` | Nome da loja, WhatsApp, frete grátis, cupons gerais, login do painel |
| `src/paginas/` | Vitrine, produto, sacola, favoritos, páginas institucionais |
| `src/painel/` | Painel administrativo (`/#painel`) |
| `src/components/` | Peças visuais (cartões, menu, sacola, janela do WhatsApp, desenhos) |
| `src/lib/` | Rotas, preços, mensagem do pedido, tema e armazenamento |
| `legado/loja-original.html` | O protótipo original compilado, só para referência |

## Coisas importantes

- **WhatsApp:** o número está em `src/loja.ts` (`whatsapp`). Com `demoMode: true` a conversa é
  simulada; troque para `false` quando o número real estiver lá.
- **Painel (`/#painel`):** as alterações ficam salvas **só no navegador** de quem editou.
  Para todo mundo ver, edite os arquivos do catálogo (ou, no futuro, ligue um banco de dados).
  O login de `src/loja.ts` não é segurança de verdade: só esconde o painel.
- **Catálogos novos** aparecem também no navegador onde o painel já foi usado.
  Para forçar todos a voltarem aos arquivos (descartando edições do painel), aumente
  `VERSAO_DADOS` em `src/loja.ts`.
- **Links:** `/#vitrine-<slug>`, `/#vitrine-<slug>--cupom-CODIGO` (já aplica o cupom),
  `/#produto-<id>`, `/#sacola`, `/#favoritos`, `/#info-entrega`, `/#painel`.
