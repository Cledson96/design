# Juscash Design System (Shadcn)

Bem-vindo ao repositorio do **Juscash Design System** baseado em **shadcn/ui** e **Tailwind CSS**. Este projeto e um monorepo que contem a biblioteca de componentes e a documentacao.

## Links Uteis

- Documentacao Interativa: https://Juscash.github.io/design-system/
- Guia de Instalacao: documentacao/instalacao/README.md
- Guia de Criacao de Componentes: documentacao/criacao/README.md

---

## Estrutura do Projeto

O projeto utiliza **NPM Workspaces** para gerenciar os pacotes:

- `packages/design-system`: O nucleo da biblioteca. Construido sobre **shadcn/ui** e **Tailwind CSS**.
- `docs`: Aplicativo Storybook para documentacao e playground.

### Principais Dependencias da Biblioteca

- React 18/19
- shadcn/ui (Base tecnica)
- Tailwind CSS

---

## Como Desenvolver

### 1. Instalacao

Na raiz do projeto, instale todas as dependencias:

```bash
npm install
```

### 2. Rodando a Documentacao Localmente

Para visualizar as alteracoes nos componentes em tempo real:

```bash
npm run dev
```

### 3. Build Completo

Para gerar o build da biblioteca e do site simultaneamente:

```bash
npm run build
```

---

## Fluxo de Deploy e Publicacao

### Publicacao da Biblioteca (@Juscash/design-system-shadcn)

A biblioteca e publicada no **GitHub Packages**. O deploy e acionado via tags:

1. Finalize suas alteracoes.
2. Execute um dos scripts de versao:
   - `npm run version:patch` (Correcoes)
   - `npm run version:minor` (Novas features)
   - `npm run version:major` (Breaking changes)
3. Execute `npm run version:publish` para subir a tag e disparar o workflow de publicacao automatica.

### Deploy da Documentacao

O site de documentacao e hospedado no **GitHub Pages**.

- O deploy e automatico sempre que houver um push ou merge na branch `main`.

---

## Tecnologias Utilizadas

- Monorepo: NPM Workspaces
- Build Tool: Tsup (biblioteca) e Storybook (docs)
- CI/CD: GitHub Actions
- UI Base: shadcn/ui
- Styling: Tailwind CSS
- Autenticacao de Pacotes: GitHub Packages (@Juscash scope)
