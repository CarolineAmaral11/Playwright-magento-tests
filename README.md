# Playwright + TypeScript — Magento Demo (Starter)

Projeto didático para começar **do zero** com Playwright testando o Magento Demo.

## 1) Pré‑requisitos
- Node.js 18+ (ou 20+ recomendado)
- Git (opcional, mas útil)
- **Instalação de deps:**

```bash
npm i
npx playwright install --with-deps
```

> Se nunca usou, rode a UI de testes:
```bash
npm run test:ui
```

E para gravar seletores automaticamente:
```bash
npm run codegen
```

## 2) Rodando os testes
```bash
npx playwright test            # headless
npm run test:ui                # interface
```

## 3) Relatórios (Allure) — opcional
```bash
npx playwright test
npm run report
```
> Requer `npx http-server`. Caso não tenha, instale com `npm i -D http-server` ou apenas abra o `index.html` da pasta `allure-report`.

## 4) Estrutura
```
tests/
  pages/          # Page Objects
  specs/          # Casos de teste
playwright.config.ts
```

## 5) Dicas rápidas
- Use `getByRole`, `getByLabel`, `getByPlaceholder` — são mais estáveis.
- Se o produto pedir variações (tamanho/cor), o Page Object já tenta selecionar automaticamente.
- Se algo falhar, abra o **trace** gerado: `playwright show-trace <arquivo.zip>`

Boa prática: rode primeiro `signup.spec.ts`, depois `login.spec.ts`, `add_to_cart.spec.ts` e por fim `checkout.spec.ts`.

---

Happy testing! 🚀
