# 🚀 Leque de Vagas

Plataforma de vagas em tecnologia voltada para profissionais em transição de carreira.

Projeto desenvolvido para a disciplina **Tecnologias para Frontend Avançado - 2026.2**.

## 👥 Equipe

- Alyere
- Linda
- Gabi
- Gabriel

---

## 📌 Sobre o projeto

O **Leque de Vagas** reúne oportunidades de tecnologia em um catálogo simples de navegar, com destaque para vagas que aceitam pessoas iniciantes.

Candidatas podem criar uma conta, pesquisar vagas, cadastrar candidaturas e acompanhar suas candidaturas em um painel. Empresas podem criar uma conta vinculada ao perfil da empresa, publicar vagas, editar ou remover vagas próprias e atualizar o perfil da empresa.

## ✨ Funcionalidades

### Candidatas

- Criar conta e entrar na plataforma com Auth.js.
- Pesquisar vagas por cargo ou empresa, sem diferenciar maiúsculas e acentos.
- Filtrar por área, senioridade, local e vagas que aceitam iniciantes.
- Compartilhar filtros pela URL e limpar todos os filtros.
- Ver detalhes da vaga e sua contagem de candidaturas.
- Enviar candidatura com nome, e-mail e habilidades da conta autenticada.
- Consultar candidaturas e desistir no painel pessoal.
- Apagar a própria conta.

### Empresas

- Criar conta de empresa em `/cadastro/empresa`.
- Publicar vaga com título, área, senioridade, local, descrição e opção para iniciantes.
- Editar, arquivar, desarquivar ou remover vagas próprias.
- Editar o perfil da empresa.
- Acompanhar vagas ativas e arquivadas no painel.

### Experiência e acessibilidade

- Layout responsivo e tema claro/escuro seguindo `prefers-color-scheme`.
- Campos associados a erros com `aria-invalid` e `aria-describedby`.
- Filtros com `aria-pressed`, contador com `aria-live` e foco visível.
- Estados de carregamento, erro e conteúdo não encontrado.
- Feedback visual em ações assíncronas e animações reduzidas quando solicitado pelo usuário.

---

## 🗺️ Rotas principais

| Rota | Acesso | Conteúdo |
| --- | --- | --- |
| `/` | Público | Apresentação da plataforma, números do catálogo e FAQ |
| `/vagas` | Público | Busca e filtros de vagas |
| `/vagas/nova` | Conta de empresa | Publicação de vaga |
| `/vagas/[id]` | Público | Detalhes da vaga e contagem de candidaturas |
| `/vagas/[id]/editar` | Conta autora da vaga | Edição e remoção da vaga |
| `/empresas` | Público | Lista de empresas |
| `/empresas/[slug]` | Público | Perfil da empresa e vagas ativas |
| `/empresas/[slug]/editar` | Conta vinculada à empresa | Edição do perfil |
| `/cadastro` | Sem sessão | Cadastro de candidata |
| `/cadastro/empresa` | Sem sessão | Cadastro da empresa e da conta responsável |
| `/entrar` | Sem sessão | Login |
| `/painel` | Com sessão | Candidaturas ou gestão de vagas da empresa |
| `/termos` | Público | Termos e Condições |
| `/privacidade` | Público | Política de Privacidade |

Qualquer rota inexistente usa a página 404 global. O link `/sobre` está presente no cabeçalho, mas a página ainda não existe.

`/termos` e `/privacidade` ficam no grupo de rotas `(institucional)`, que não altera a URL.

---

## 🛠️ Tecnologias

- [Next.js 16](https://nextjs.org/) com App Router e Turbopack
- [React 19](https://react.dev/)
- [TypeScript 5](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Auth.js v5](https://authjs.dev/) com `next-auth`
- [Zod 4](https://zod.dev/) para validação no servidor
- [ESLint 9](https://eslint.org/)
- [Vercel](https://vercel.com/) para deploy contínuo

### Recursos do Next.js em uso

- Server Components e Server Actions
- `useActionState` e `useFormStatus`
- `Suspense`, `loading.tsx`, `error.tsx` e `not-found.tsx`
- `updateTag` para invalidação imediata de dados em cache
- `generateMetadata` e `generateStaticParams`
- Rotas dinâmicas, layouts agrupados e navegação segura

---

## 🔄 Como o sistema funciona

```mermaid
flowchart LR
    N["Navegador"] --> P["Página Next.js"]
    P -->|Dados públicos| API["API da equipe"]
    P -->|Formulário| SA["Server Action"]
    SA --> Z["Validação Zod"]
    Z --> S["Sessão Auth.js"]
    S -->|Permissão autorizada| API
    S -->|Permissão recusada| ER["Erro no formulário"]
    API -->|Sucesso| C["Invalida cache"]
    C --> R["Atualiza página ou redireciona"]
    API -->|Erro| ER
```

### Dados

`lib/api.ts` concentra as chamadas à API compartilhada da disciplina:

```text
https://aulas.umlequedetecnologia.com.br/api/leque-de-vagas/equipe/leque-de-vagas
```

Vagas, empresas, pessoas e candidaturas são armazenados pela API externa. Dados públicos usam revalidação de 60 segundos. Dados privados usam `no-store`. Após uma gravação, as Server Actions atualizam as etiquetas de `vagas`, `empresas` ou `candidaturas`.

### Conta de candidata

1. Em `/cadastro`, a pessoa informa nome, e-mail e senha.
2. A Server Action valida os dados e cria a pessoa na API.
3. O Auth.js inicia uma sessão JWT e redireciona para `/painel`.
4. Ao candidatar-se, nome, e-mail e id da pessoa vêm da sessão autenticada.
5. O painel lista candidaturas, permite desistir e permite apagar a conta.

### Conta de empresa

1. Em `/cadastro/empresa`, a pessoa informa seus dados e os dados públicos da empresa.
2. A aplicação cria a empresa e depois a pessoa com papel `empresa` e vínculo ao slug.
3. Se a criação da conta falhar, tenta remover a empresa criada para evitar um cadastro incompleto.
4. A conta publica vagas usando seu id como `autorId`.
5. Cada edição, arquivamento ou remoção confirma que a vaga pertence à conta autenticada.
6. O perfil da empresa só pode ser editado por uma conta vinculada ao mesmo slug.

### Autorização

Como a API externa não representa a sessão do Next.js, o projeto confirma permissões em duas camadas:

- `proxy.ts` protege rotas e impede acesso indevido pelo navegador.
- `lib/permissoes.ts` e as Server Actions verificam novamente papel, vínculo com empresa e propriedade dos registros antes de gravar.

---

## 📁 Estrutura principal

```text
leque-de-vagas/
├── app/
│   ├── api/auth/[...nextauth]/ # Handlers do Auth.js
│   ├── (institucional)/        # Termos e Privacidade
│   ├── cadastro/               # Cadastro de candidata e empresa
│   ├── entrar/                 # Login
│   ├── painel/                 # Painel da candidata ou empresa
│   ├── vagas/
│   │   ├── nova/               # Publicação
│   │   └── [id]/               # Detalhes, candidatura e edição
│   └── empresas/[slug]/        # Perfil público e edição
├── components/
│   ├── ui/                     # Botão e campos reutilizáveis
│   └── ...                     # Mural, filtros, vagas e candidatura
├── lib/
│   ├── api.ts                  # Chamadas à API
│   ├── esquemas.ts             # Validação Zod
│   ├── formulario.ts           # Estado e erros de formulário
│   ├── permissoes.ts           # Regras de autorização
│   └── sessao.ts               # Usuário autenticado
├── auth.ts                     # Configuração do Auth.js
├── proxy.ts                    # Proteção de rotas
└── public/
```

## 🧩 Componentes relevantes

| Componente | Responsabilidade |
| --- | --- |
| `Cabecalho` | Navegação principal |
| `LequeBackground` | Leque animado da página inicial |
| `MuralDeVagas` | Busca, filtros, contagem e cards |
| `NumerosDoCatalogo` | Totais fornecidos pela API |
| `FormularioDeVaga` | Publicação e edição de vagas |
| `FormularioDeCandidatura` | Candidatura com validação e feedback |
| `AbasDaEmpresa` | Abas Sobre e Vagas |
| `BotaoCopiarLink` | Copia o endereço da vaga |
| `BotaoDeEnviar` | Estado pendente dos formulários |

---

## 🎨 Design

As cores são tokens semânticos definidos em `app/globals.css` com `@theme inline` do Tailwind CSS 4.

| Token | Claro | Escuro |
| --- | --- | --- |
| `fundo` | `#ffffff` | `#0a0710` |
| `superficie` | `#f4f4f5` | `rgba(255, 255, 255, 0.04)` |
| `borda` | `#e4e4e7` | `rgba(255, 255, 255, 0.08)` |
| `principal` | `#18181b` | `#f5f0f7` |
| `suave` | `#52525b` | `#b8aec2` |
| `erro` | `#9f1239` | `#ff8db5` |
| `sucesso` | `#166534` | `#86efac` |
| `destaque` | `#9d174d` | `#ff6ec7` |
| `foco` | `#6d28d9` | `#b968ff` |

O projeto usa as fontes Clash Display e Satoshi do Fontshare e respeita `prefers-reduced-motion`.

---

## 🔐 Configuração local

O Auth.js precisa de um segredo que não pode ser versionado. Gere o valor e coloque-o apenas em `.env.local`:

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

```text
AUTH_SECRET=cole-o-valor-gerado-aqui
```

Para testar com `npm start`, configure também:

```text
AUTH_TRUST_HOST=true
```

Na Vercel, configure um `AUTH_SECRET` próprio nas variáveis do projeto. Use somente credenciais de demonstração fornecidas pela equipe do curso.

## 💻 Como executar

**Pré-requisitos:** Node.js 20.9 ou superior, npm e conexão com a API da disciplina.

```bash
# Clonar
git clone https://github.com/Gabriel-Amorim-dev/leque-de-vagas.git

# Entrar na pasta
cd leque-de-vagas

# Instalar dependências
npm install
```

Crie o `.env.local` com `AUTH_SECRET` e execute:

```bash
npm run dev
```

Abra `http://localhost:3000`.

### Scripts

| Comando | Função |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm run start` | Servidor de produção |
| `npm run lint` | Execução do ESLint |
| `npm run api` | JSON Server local no modo legado; não é usado pela aplicação atual |

---

## 🧭 Decisões importantes

- A API compartilhada substituiu dados locais em memória, que eram perdidos ao reiniciar o servidor.
- O formulário único `FormularioDeVaga` evita duplicação entre publicação e edição.
- Os filtros permanecem nos parâmetros da URL para facilitar compartilhamento e navegação.
- Nome, e-mail e id da candidatura vêm da sessão, não de campos enviados pelo navegador.
- O tema funciona via CSS e preferência do sistema, sem armazenar um cookie de tema.

## ⚠️ Limitações conhecidas

- Sem upload ou armazenamento de currículos.
- Sem troca de mensagens entre candidata e empresa.
- Sem etapas de processo seletivo.
- Sem pagamentos ou destaque patrocinado de vagas.
- `/sobre` ainda não foi implementada.
