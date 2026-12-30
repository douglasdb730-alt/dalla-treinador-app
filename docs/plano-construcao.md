# App do Alex no ar — plano de construção com Codex

Preparado em 2026-12-30 para Douglas. O protótipo clicável aprovado é a referência visual e de fluxo; ele não é o código de produção. A produção nasce em repositório próprio, com login, banco, regras de acesso, IA no servidor e deploy controlado.

## Decisão recomendada

Construir uma **V1 piloto fechada**, não o produto inteiro de uma vez:

- Alex convida manualmente os primeiros alunos.
- Aluno faz onboarding, cadastra prova-alvo e envia check-in semanal.
- IA gera a planilha em formato estruturado seguindo a metodologia do Alex.
- Validador automático confere as regras duras.
- Alex edita/aprova na fila; nenhuma planilha sai sem aprovação.
- Aluno vê a semana aprovada no app.
- Loja de afiliados entra simples, depois do ciclo semanal funcionar.
- Pagamento recorrente e cadastro público entram depois do piloto com alunos reais.

Isso reduz risco: primeiro prova que o ciclo semanal economiza tempo do Alex; depois automatiza cobrança e aquisição.

## Arquitetura sugerida

| Parte | Escolha | Motivo |
|---|---|---|
| App | Next.js + TypeScript, PWA mobile-first | Um código para celular/desktop, instalável sem loja de aplicativos |
| Interface | Tailwind + componentes acessíveis | Reproduz o protótipo com consistência e tema claro/escuro |
| Banco e login | Supabase Auth + Postgres + Storage | Login, banco relacional, arquivos de print/PDF e regras por linha (RLS) |
| Hospedagem | Vercel | Preview por alteração e produção com domínio próprio |
| IA | Gemini API chamada somente pelo servidor | Chave nunca aparece no navegador; resposta em JSON validado |
| Regras | Código determinístico no servidor | Teto de volume, dor, descanso e taper não dependem só do texto da IA |
| Avisos | App primeiro; WhatsApp oficial depois | Evita travar o piloto em aprovação de templates/número |
| PDF | Geração no servidor | Planilha com marca para baixar/compartilhar |
| Erros/logs | Sentry ou equivalente + logs da Vercel | Saber quando geração/envio falhar |
| Código | GitHub privado | Histórico, revisão e retorno de versão |

Endereço sugerido: `app.dominio-do-alex.com.br`. A landing pública pode ficar no domínio principal depois.

## Contas e propriedade

Criar tudo em nome do negócio do Alex ou com acesso administrativo claro para Douglas e Alex:

1. GitHub: repositório privado.
2. Vercel: projeto conectado ao repositório.
3. Supabase: projetos separados de desenvolvimento e produção.
4. Domínio: registrar/gerenciar onde o Alex já tiver conta, se houver.
5. Google AI/Gemini: chave de API com limite de gasto/alerta.
6. WhatsApp: número dedicado da assessoria e conta oficial quando chegar a fase de avisos.
7. Gateway de pagamento: somente na fase de cobrança recorrente.

Nenhuma senha ou chave vai para o chat, para o Codex em texto solto ou para o GitHub. Chaves ficam nas variáveis de ambiente da Vercel/Supabase e num cofre de senhas.

## Antes de codar: intake mínimo do Alex

Sem isto, o Codex constrói telas bonitas com metodologia inventada:

- Nome/marca, logo, cores e domínio.
- Quantidade de alunos e quantas planilhas por semana.
- Prompt que ele usa hoje no Gemini.
- 5–10 planilhas reais recentes, anonimizadas se necessário.
- Regras de progressão de volume e longão.
- Semana de recuperação: frequência e redução.
- Regras por dor: leve, moderada e forte.
- Treinos proibidos por nível.
- Zonas de pace/frequência e como ele define ritmo.
- Taper e pós-prova para 5k, 10k, meia e maratona.
- Dias/horários de check-in, aprovação e entrega.
- Como cobra hoje e política de pausa/inadimplência.
- Produtos/links de afiliado que ele realmente recomenda.

## Ordem de construção no Codex

Trabalhar em tarefas pequenas, uma por vez, com revisão e teste no celular antes da próxima.

### Marco 0 — Fundação

- Criar repositório e projeto Next.js/TypeScript.
- Configurar qualidade: lint, testes, formatação e integração contínua.
- Criar `AGENTS.md` com as regras do projeto.
- Configurar ambientes local, preview e produção.
- Criar página inicial provisória e tema claro/escuro.
- Deploy de preview funcionando.

**Pronto quando:** Douglas abre o link de preview no celular e uma alteração pequena chega ao preview sem quebrar o projeto.

### Marco 1 — Login, papéis e banco

- Supabase Auth por e-mail/senha ou link mágico.
- Papéis: aluno, treinador e administrador.
- Tabelas principais: perfis, alunos, provas, check-ins, planilhas, treinos, aprovações, alertas, produtos, cliques e metodologia.
- RLS em todas as tabelas: aluno só vê os próprios dados; Alex vê os alunos dele; administrador tem acesso controlado.
- Dados fictícios de desenvolvimento, nunca dados reais no ambiente de teste.
- Testes automáticos de permissão entre dois alunos.

**Pronto quando:** Camila fictícia não consegue ver dados de outro aluno nem pela tela nem por chamada direta ao banco/API.

### Marco 2 — Área do aluno

- Onboarding e consentimento de dados de saúde.
- Hoje, Semana, Check-in, Provas, Evolução e Perfil.
- Check-in em etapas, com rascunho e pergunta sobre prova nas próximas duas semanas.
- Cadastro de prova-alvo/prova-treino.
- Marcar treino feito/parcial/não feito, esforço e dor.
- PWA instalável e cache da semana atual.

**Pronto quando:** um aluno fictício completa onboarding, cadastra prova e envia check-in em menos de dois minutos no celular.

### Marco 3 — Área do Alex sem IA ainda

- Fila de aprovação, lista/ficha de alunos, agenda de provas e alertas.
- Alex monta ou edita uma planilha manualmente.
- Aprovar publica a semana para o aluno.
- Histórico de alterações e observações privadas.
- Trava anti-duplicação por aluno/semana.

**Pronto quando:** o ciclo manual completo funciona sem planilha duplicada e sem aluno ver rascunho não aprovado.

### Marco 4 — IA com regras duras

- Servidor monta o contexto: perfil, objetivo, prova, últimas semanas, check-in, metodologia e exemplos aprovados.
- Gemini devolve JSON estruturado, nunca texto livre como fonte oficial.
- Validador confere esquema, dias disponíveis, volume, progressão, longão, descanso, dor e taper.
- Resultado inválido não entra como aprovável: tenta corrigir uma vez ou cai para edição manual do Alex com erro visível.
- Fila mostra justificativa, alertas e conferência regra por regra.
- Alex pode aprovar, editar ou pedir refação com instrução.
- Registrar modelo, versão da metodologia, custo estimado e edições do Alex.

**Pronto quando:** casos de teste com dor, prova no domingo, semana fraca e volume excessivo são bloqueados ou ajustados conforme as regras do Alex.

### Marco 5 — Piloto fechado

- Domínio de produção, HTTPS, backups e monitoramento.
- Alex convida 3–5 alunos voluntários.
- Avisos inicialmente dentro do app e, se necessário, botão para Alex chamar no WhatsApp.
- Acompanhar tempo de aprovação, edições, erros e dúvidas dos alunos.
- Corrigir fricção antes de abrir para toda a base.

**Pronto quando:** duas semanas reais passam sem planilha errada/duplicada e o Alex aprova aluno sem alerta em menos de um minuto.

### Marco 6 — WhatsApp, PDF e loja

- Número dedicado e WhatsApp oficial com templates aprovados.
- Avisos de check-in, planilha pronta e lembretes com opt-in.
- Trava anti-duplicação e registro de cada envio; resultado ambíguo nunca reenvia sozinho.
- PDF da semana.
- Vitrine de afiliados com “por que indico”, selo de publicidade e medição de cliques.

### Marco 7 — Cobrança e abertura

- Cadastro público e pagamento recorrente no gateway.
- Pix/cartão conforme o gateway escolhido; dados de cartão nunca no banco próprio.
- Pausa, cancelamento, carência e inadimplência.
- Landing pública, termos, privacidade e suporte.
- Abrir para a base atual e só depois vender para novos alunos.

## Como usar o Codex sem virar bagunça

1. Um marco por tarefa; nada de pedir “constrói o app inteiro”.
2. Antes de codar, pedir plano curto, arquivos afetados e riscos.
3. Exigir testes e instruções de como testar no celular.
4. Revisar a alteração e abrir o preview antes de aprovar.
5. Não aceitar chave secreta no código, regra de acesso só na tela ou IA chamada direto do navegador.
6. Cada marco termina com commit/PR pequeno e descrição do que foi testado.
7. Se o Codex inventar regra de treino, parar e voltar ao intake do Alex.

## Arquivo `AGENTS.md` para colocar na raiz do repositório

```md
# Regras do projeto — App de corrida do Alex

## Produto
- PWA mobile-first em português brasileiro.
- Perfis: aluno, treinador e administrador.
- O aluno faz check-in semanal e cadastra provas.
- A IA propõe a planilha; o treinador sempre aprova antes de o aluno ver.
- Dor/lesão relevante gera alerta e nunca é diagnosticada pela IA.
- Loja é vitrine de afiliados, sem checkout próprio.

## Arquitetura
- Next.js + TypeScript.
- Supabase Auth/Postgres/Storage com RLS em todas as tabelas.
- Gemini somente em código de servidor; resposta validada por esquema.
- Regras duras de treino em código determinístico e testes.
- Nenhum segredo no repositório ou no navegador.

## Segurança e privacidade
- Aluno acessa somente os próprios dados.
- Dados de saúde exigem consentimento e finalidade clara.
- Logs não registram senha, chave, print ou observação sensível completa.
- Pagamento fica no gateway; nunca salvar cartão.

## Qualidade
- Toda regra de negócio nova precisa de teste.
- Toda tela precisa funcionar em celular pequeno, tema claro e escuro.
- Não duplicar check-in, planilha ou notificação por aluno/semana.
- Resultado ambíguo de envio nunca dispara reenvio automático.
- Antes de concluir uma tarefa, rodar lint, testes e build; relatar o que foi testado.
```

## Primeiro prompt para o Codex

```text
Você vai construir a V1 piloto de um web app de assessoria de corrida.

Leia primeiro:
1. AGENTS.md
2. docs/desenho-completo.md
3. docs/intake-alex.md (se já existir)

Referência visual: protótipo aprovado com área pública, área da aluna Camila,
área do treinador Alex, check-in em etapas, aba Provas, fila de aprovação,
agenda de provas, loja de afiliados e botão claro/escuro. O protótipo é
referência de fluxo/visual, não código de produção.

Nesta tarefa, faça SOMENTE o Marco 0 — Fundação:
- criar/configurar o projeto Next.js com TypeScript;
- estrutura de pastas clara;
- tema claro/escuro com botão;
- página inicial provisória mobile-first;
- lint, testes básicos e build;
- README com como rodar localmente e quais variáveis de ambiente serão
  necessárias depois, sem valores secretos;
- nenhuma integração real ainda: sem login, sem banco, sem Gemini,
  sem WhatsApp e sem pagamento.

Antes de alterar arquivos, apresente um plano curto e os riscos.
Depois implemente, rode lint/testes/build e me diga exatamente como testar
no celular pelo preview. Não invente regras de treinamento.
```

## Custos e prazos realistas

- Piloto pequeno pode começar nos planos gratuitos, conferindo limites e termos comerciais atuais.
- Produção comercial foi estimada anteriormente na ordem de US$ 45/mês fixos com Supabase Pro + Vercel Pro, mais centavos de IA/WhatsApp por aluno. Confirmar preços no momento da contratação.
- Domínio é custo anual separado.
- Com intake pronto e revisão rápida de Douglas/Alex, o piloto fechado é trabalho de algumas semanas em tempo parcial, não de um único prompt. O gargalo tende a ser metodologia, testes com alunos e ajustes de fluxo, não gerar telas.

## O que não fazer

- Não publicar o HTML do protótipo como se fosse o sistema real.
- Não conectar a API do Strava para alimentar IA sem autorização escrita do Strava.
- Não deixar a IA enviar planilha direto ao aluno na V1.
- Não usar número pessoal do Alex ou de Douglas para automação.
- Não construir marketplace com pagamento entre alunos agora.
- Não abrir cadastro público antes do piloto fechado funcionar.
