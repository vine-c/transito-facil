# Trânsito Fácil

Plataforma web gratuita de apoio à primeira habilitação. Reúne simulados, placas brasileiras e situações de trânsito com correção comentada. O conteúdo é voltado a candidatos à habilitação e instrutores de autoescolas em Ribeirão Preto, São Paulo.

## Problema e objetivo

O estudo para a prova teórica envolve regras, sinais e decisões de segurança que nem sempre são fáceis de revisar em conjunto. O Trânsito Fácil oferece atividades curtas, com explicações e referências, em uma interface pensada para o celular.

O trabalho integra a Atividade Extensionista II do curso de Análise e Desenvolvimento de Sistemas da UNINTER. A aplicação na comunidade está prevista para uma etapa posterior. A proposta se relaciona ao ODS 4 (Educação de Qualidade), ao ODS 3 (Saúde e Bem-Estar) e ao ODS 10 (Redução das Desigualdades). [Agenda 2030](https://brasil.un.org/pt-br/91863-agenda-2030-para-o-desenvolvimento-sustent%C3%A1vel)

## O que a plataforma oferece

| Área | Funcionalidade |
| --- | --- |
| Simulados | 50 questões autorais em cinco temas. Cada rodada tem dez questões, com perguntas e alternativas embaralhadas. O simulado geral sorteia duas questões de cada tema. |
| Sinalização | Catálogo com 12 placas brasileiras ilustradas, busca por nome, código ou significado e filtros por categoria. |
| Quiz de placas | Dez sinais sorteados do catálogo por rodada, quatro significados por pergunta e correção comentada. |
| Trânsito na prática | Dez situações interativas com explicações e fontes. |
| Mecânica básica | Oito fichas de orientação preventiva, com referência ao manual do fabricante. |
| Histórico | Tentativas de simulados e quiz de placas, acertos, aproveitamento, média aritmética, melhor resultado e exclusão com confirmação. |
| Sobre | Contexto acadêmico, acessibilidade, privacidade, tecnologias, ODS e referências. |
| Avaliação | Botão de acesso ao link voluntário de um formulário externo quando configurado. |

## Stack

React, TypeScript, Vite, Tailwind CSS 4, botão no padrão shadcn/ui, Radix UI para confirmação, Lucide React e React Router. O conteúdo fica em módulos TypeScript e os resultados ficam no LocalStorage. O projeto usa ESLint, Vitest e React Testing Library. O versionamento é preparado para Git e GitHub e a hospedagem planejada é a Vercel.

## Executar em outro computador

1. Instale o Node.js compatível com o campo `engines` de `package.json` e o npm que o acompanha. O projeto foi desenvolvido com Node.js 24.14.0 e npm 11.9.0. Use Git se for clonar o repositório.
2. Obtenha uma cópia do código-fonte. Quando o repositório GitHub estiver disponível, use a opção de clonar da página do repositório ou baixe o ZIP e extraia a pasta.
3. No terminal, entre na pasta que contém `package.json` e rode:

   ```sh
   npm ci
   npm run dev
   ```

4. Abra o endereço mostrado pelo Vite, normalmente `http://localhost:5173`. No Windows, use `npm.cmd` no lugar de `npm` se a política do PowerShell bloquear `npm.ps1`.

A instalação precisa de acesso ao registro npm. O uso das atividades no navegador utiliza recursos servidos com a aplicação.

| Comando | Finalidade |
| --- | --- |
| `npm ci` | Instalar as versões de `package-lock.json`. |
| `npm run dev` | Iniciar o servidor de desenvolvimento. |
| `npm run lint` | Executar ESLint. |
| `npm test` | Executar toda a suíte Vitest uma vez. |
| `npm run test:watch` | Reexecutar os testes durante a edição. |
| `npm run build` | Verificar o TypeScript e gerar a versão de produção em `dist/`. |
| `npm run preview` | Servir localmente a versão já gerada. |

Os testes cobrem a seleção sem repetição, o gabarito após embaralhar, a pontuação, a integridade dos dados, o armazenamento local e os principais fluxos de interface. Para testar a versão de produção, rode `npm run build` e depois `npm run preview`. Visite uma rota interna como `/placas` e atualize a página.

## Publicação na Vercel

1. Envie os arquivos do projeto para um repositório GitHub. Inclua `package-lock.json` e `vercel.json`.
2. Na Vercel, crie um projeto importando esse repositório. Use o preset **Vite**, a raiz do repositório e uma versão de Node.js compatível.
3. Use `npm ci` como comando de instalação se configurar o campo manualmente, `npm run build` para compilar e `dist` como diretório de saída. Nenhuma variável de ambiente é necessária.
4. Publique e abra a URL fornecida pela Vercel. Verifique o carregamento de `/placas`, `/placas/quiz` e `/historico` ao acessar diretamente e ao recarregar.

O arquivo `vercel.json` encaminha as rotas da SPA ao `index.html`. [Documentação do Vite na Vercel](https://vercel.com/docs/frameworks/frontend/vite#using-vite-to-make-spas)

## Estrutura

```text
public/placas/                 Ilustrações educativas locais
src/
  components/                  Botões, formulários, correção e pontuação
  config/site.ts               Link de avaliação
  data/                        Questões, placas, situações, fichas e fontes
  layouts/                     Menu, rodapé e foco ao navegar
  pages/                       Páginas da aplicação
  services/storage.ts          Validação e persistência no navegador
  tests/                       Testes unitários e de interface
  utils/quiz.ts                Seleção, embaralhamento e pontuação
  types.ts                     Contratos de conteúdo e resultados
  styles.css                   Tema, estados de interação e responsividade
docs/atividade-extensionista-II/  Material de apoio acadêmico
```

### Adicionar questões

Em `src/data/questions.ts`, acrescente um item `exercise` ao grupo correspondente. Informe um ID único e estável, enunciado, quatro alternativas distintas, posição correta de 0 a 3, explicação e referência oficial. O identificador da alternativa é derivado da posição original e permanece estável quando a interface embaralha as opções. Preserve a posição de alternativas já publicadas ao corrigir apenas texto. Mantenha pelo menos dez questões em cada categoria e rode `npm test`.

### Adicionar placas

Em `src/data/signs.ts`, adicione o código, a categoria, o nome, o significado, a explicação e um texto alternativo que descreva os elementos visuais. Salve a ilustração local em `public/placas/`, usando o código em minúsculas como nome do SVG. Confira símbolo, cores e formato no volume oficial aplicável. O quiz usa os significados do próprio catálogo, então mantenha-os distinguíveis entre si.

### Configurar a avaliação

1. Crie um formulário opcional e informe sua finalidade de avaliação acadêmica. Evite solicitar identificadores. Se usar Google Forms, publique com o acesso geral por link e deixe a coleta de e-mails e o limite de uma resposta desativados. Valide o acesso em uma janela anônima. [Ajuda do Google Forms](https://support.google.com/docs/answer/2839588?hl=pt-BR)
2. Copie o link de resposta em HTTPS para `feedbackUrl`, em `src/config/site.ts`, e gere uma nova versão. Enquanto o campo estiver vazio, o botão informa que o formulário ainda está indisponível.

Perguntas sugeridas para o formulário:

- Você achou o site fácil de utilizar?
- Os conteúdos apresentados foram úteis?
- Os simulados ajudaram a identificar dificuldades?
- Você utilizaria o site novamente?
- Qual funcionalidade poderia melhorar?

## Limites e privacidade

- Projeto acadêmico independente. As atividades são autorais e destinadas ao estudo. A plataforma não é um serviço oficial nem simula o banco de questões de um Detran.
- O histórico e a categoria escolhida ficam no mesmo perfil de navegador e endereço do site. Limpar dados do site, usar outro dispositivo ou bloquear LocalStorage afeta a persistência. Respostas de uma rodada em andamento ficam na memória da página.
- As funções principais rodam no frontend, sem cadastro, backend, banco de dados, rastreamento ou coleta de dados pessoais. Referências e eventual formulário usam links externos.
- O projeto adota foco visível, navegação por teclado, equivalentes textuais para placas e feedback com texto. A conformidade integral com WCAG 2.2 AA depende de avaliação dedicada, incluindo leitores de tela. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- As placas são ilustrações educativas. Para uso em via pública, consulte os desenhos e parâmetros oficiais. Normas podem mudar e orientações de manutenção variam por veículo.

## Referências de conteúdo

- Presidência da República. [Código de Trânsito Brasileiro, Lei nº 9.503/1997, texto compilado](https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm).
- SENATRAN e CONTRAN. [Resoluções CONTRAN e anexos da Resolução nº 973/2022, Manual Brasileiro de Sinalização de Trânsito](https://www.gov.br/transportes/pt-br/pt-br/assuntos/transito/conteudo-Senatran/resolucoes-contran).
- Detran-PR. [Direção defensiva](https://www.detraneduca.pr.gov.br/Pagina/Direcao-defensiva).
- DetranRS. [Condução segura](https://escola.detran.rs.gov.br/wp-content/uploads/2025/03/3.-Conducao-Segura_2025.pdf) e [Funcionamento do veículo](https://escola.detran.rs.gov.br/wp-content/uploads/2025/03/6.-Funcionamento-do-Veiculo_2025.pdf).
- PRF. [Orientações de viagem](https://www.gov.br/prf/pt-br/seguranca-viaria/orientacoes-de-viagem) e [Cuidados ao dirigir no período chuvoso](https://www.gov.br/prf/pt-br/noticias/estaduais/pernambuco/2022/agosto/prf-orienta-motoristas-sobre-cuidados-ao-dirigir-durante-periodo-chuvoso/).
- Ministério da Saúde. [SAMU 192](https://www.gov.br/saude/pt-br/composicao/saes/samu-192/samu-192).
- Corpo de Bombeiros Militar de Mato Grosso do Sul. [Primeiros socorros no trânsito](https://www.bombeiros.ms.gov.br/primeiros-socorros-no-transito/).

## Atividade Extensionista II

- [Cronograma planejado](docs/atividade-extensionista-II/cronograma.md)
- [Checklist de evidências](docs/atividade-extensionista-II/evidencias-checklist.md)
- [Roteiro do vídeo](docs/atividade-extensionista-II/roteiro-video.md)
- [Texto-base do relatório](docs/atividade-extensionista-II/relatorio-base.md)
