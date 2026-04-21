# Deploy do Earnmore no Render (Static Site)

Este guia explica como publicar o projeto **earnmore** no [Render](https://render.com) como **Static Site**.

---

## Pré-requisitos

1. **Conta no Render** – [Criar conta](https://dashboard.render.com/register)
2. **Repositório Git** – O código deve estar num repositório (GitHub, GitLab ou Bitbucket) para o Render fazer o deploy automático

Se o projeto ainda não estiver num repositório:

```bash
git init
git add .
git commit -m "Prepare for Render deploy"
git remote add origin <URL_DO_SEU_REPO>
git push -u origin main
```

---

## Opção A: Deploy com `render.yaml` (recomendado)

O projeto já inclui um `render.yaml` na raiz. O Render usa esse ficheiro para configurar o Static Site.

### Passos

1. Aceda ao [Render Dashboard](https://dashboard.render.com/) e faça login.
2. Clique em **New** → **Static Site**.
3. **Connect repository**: escolha o repositório onde está o earnmore (conecte GitHub/GitLab/Bitbucket se ainda não estiver).
4. Configure:
   - **Name**: `earnmore` (ou outro nome).
   - **Branch**: `main` (ou a branch que usar para produção).
   - O Render pode **detetar automaticamente** o `render.yaml`. Se aparecer a opção **Apply render.yaml**, use-a para aplicar a configuração do ficheiro.
5. Se **não** usar o blueprint:
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
   - Depois do primeiro deploy, em **Settings** → **Redirects/Rewrites** adicione:
     - **Source**: `/*`
     - **Destination**: `/index.html`
     - **Action**: **Rewrite**
6. Clique em **Create Static Site**.

O Render vai instalar dependências, correr o build e publicar a pasta `dist`. O site ficará disponível em `https://<nome-do-service>.onrender.com`.

---

## Opção B: Configuração manual (sem render.yaml)

Se preferir não usar o `render.yaml`:

1. **New** → **Static Site** e conecte o repositório.
2. Preencha:
   - **Name**: `earnmore`
   - **Branch**: `main`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
3. **Create Static Site**.
4. Depois do primeiro deploy, vá a **Settings** do site → **Redirects/Rewrites** e adicione:
   - **Source Path**: `/*`
   - **Destination Path**: `/index.html`
   - **Action**: **Rewrite**

Isto é necessário para o **React Router** funcionar (evitar 404 ao atualizar a página ou aceder a rotas diretamente).

---

## Build local (testar antes de subir)

Para garantir que o build corre bem no Render:

```bash
npm install
npm run build
```

A pasta `dist/` é gerada. Para testar localmente:

```bash
npm run preview
```

---

## Variáveis de ambiente

Se no futuro precisar de variáveis (ex.: API keys), configure em:

**Dashboard** → **seu Static Site** → **Environment** → **Add Environment Variable**.

No código use `import.meta.env.VITE_*` (variáveis precisam do prefixo `VITE_` no Vite para serem expostas no frontend).

---

## Domínio próprio

No Render: **Settings** → **Custom Domains** → **Add Custom Domain** e siga as instruções para apontar o DNS (CNAME ou A record).

---

## Resumo rápido

| Campo              | Valor                              |
|--------------------|------------------------------------|
| Build Command      | `npm install && npm run build`     |
| Publish Directory  | `dist`                             |
| Rewrite (SPA)      | `/*` → `/index.html` (Rewrite)     |

Depois de configurar, cada **push** para a branch escolhida dispara um novo deploy automático.
