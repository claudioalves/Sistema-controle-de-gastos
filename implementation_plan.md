# Controle Financeiro Pessoal - Plano de Implementação

Aplicativo de controle financeiro pessoal utilizando Next.js e Supabase, desenvolvido para rodar localmente.

## Arquitetura
- **Frontend:** Next.js (App Router) com React.
- **Estilização:** Tailwind CSS para design responsivo e moderno.
- **Componentes:** Shadcn/ui (Radix UI) para componentes acessíveis e rápidos de implementar, e Lucide React para ícones.
- **Backend/Database:** Supabase cloud (PostgreSQL) para banco de dados e comunicação em tempo real se necessário.
- **Autenticação:** Para uso primariamente local, não implementaremos autenticação complexa (modo single-user local implícito), mas o Supabase abstrai a conexão de forma segura se decidirmos escalar.

## Estrutura de Pastas (Next.js App Router)
```text
/
├── app/
│   ├── layout.tsx                # Layout principal com menu lateral/superior
│   ├── page.tsx                  # Dashboard (Resumo inicial)
│   ├── transactions/
│   │   ├── page.tsx              # Lista detalhada de transações
│   │   └── new/page.tsx          # Cadastro de nova transação
│   └── globals.css               # Estilos globais Tailwind
├── components/
│   ├── dashboard/                # Componentes da tela inicial (cards de resumo)
│   ├── transactions/             # Formulários e tabelas referentes às transações
│   └── ui/                       # Componentes base genéricos (Botões, Inputs, Dialogs)
├── lib/
│   ├── supabase/
│   │   └── client.ts             # Instância do cliente Supabase
│   └── utils.ts                  # Funções utilitárias (formatação de moeda, datas)
├── types/
│   └── index.ts                  # Definições de tipos TypeScript (Transaction, Category)
└── public/                       # Assets estáticos
```

## Tabelas do Supabase
Iremos criar uma tabela unificada para simplificar o esquema de contas a pagar e receber.

### Tabela: `transactions`
| Coluna        | Tipo                           | Descrição/Restrições                                                                 |
|---------------|--------------------------------|---------------------------------------------------------------------------------------|
| `id`          | `uuid` (Primary Key)           | Identificador único gerado automaticamente.                                           |
| `created_at`  | `timestamp with time zone`     | Data de criação do registro.                                                          |
| `description` | `text`                         | Descrição da conta (Ex: Conta de Luz, Salário).                                       |
| `amount`      | `numeric`                      | Valor numérico da transação.                                                          |
| `type`        | `text` (ou `enum`)             | 'income' (receber) ou 'expense' (pagar).                                              |
| `due_date`    | `date`                         | Data de vencimento ou previsão de recebimento.                                        |
| `category`    | `text`                         | Alimentação, Moradia, Assinaturas, Transporte, Saúde, Receita, Outros.                |
| `status`      | `text`                         | 'pendente', 'pago', 'recebido'.                                                       |

## Ordem de Implementação

1. **Setup Inicial:**
   - Criar o projeto Next.js com `create-next-app` (TypeScript, Tailwind, App Router).
   - Instalar dependências core de UI (shadcn/ui e lucide-react).

2. **Configuração Supabase Cloud:**
   - Aguardar você disponibilizar o acesso (URL e Anon Key) do projeto Supabase.
   - Criar a tabela `transactions` executando o script SQL gerado no painel do Supabase.
   - Criar arquivo `lib/supabase/client.ts` conectado via `.env.local`.

3. **Componentes Base e Layout:**
   - Desenvolver o layout raiz para acomodar a navegação global.
   - Criar componentes base de visualização e inputs.

4. **Dashboard (Tela Inicial):**
   - Implementar a listagem dos dados sumarizados.
   - Calcular e exibir em cards de Destaque: Saldo Total, Total a Pagar e Total a Receber.

5. **Funcionalidades de Cadastro e Edição (Transações):**
   - Página com o formulário de cadastro validando as categorias e se é a pagar/receber.
   - Página da listagem detalhada das transações contendo o botão rápido de ação (Pagar / Receber).

6. **Refinamento Final e UX:**
   - Feedbacks visuais para o usuário (loading states e toasts para sucesso/falha).
   - Teste final focado em responsividade para telas menores.
