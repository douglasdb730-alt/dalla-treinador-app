# Intake do Alex — Dalla Treinador

Respostas recebidas por Douglas em 2026-12-30. Este arquivo é a fonte de verdade para o repositório do Codex (`docs/intake-alex.md`). O que estiver em “pendências” não deve ser inventado pelo Codex nem pela IA.

## Marca e operação

- Nome oficial: **Dalla Treinador**.
- Grupo local relacionado: **Discípulos de Leopoldo**.
- Identidade visual: corrida de rua; cores do app **preto, branco e vermelho**.
- Domínio/site: ainda não tem.
- Canal principal: Instagram **@Dalla.treinador**.
- Alunos: cerca de **15–16 ativos** na consultoria online de corrida e academia, além de Pilates presencial e atendimentos de fisioterapia.
- Processo atual: planilhas semanais no Google Docs, atualizadas geralmente logo depois do treino de domingo.
- Preço conhecido: cerca de **R$ 40/mês**; vencimento individual na data em que cada aluno iniciou.
- Pausa/ajuste por viagem ou lesão: aceito quando o aluno avisa com antecedência.
- Check-in: prazo de retorno/fechamento da semana de **24 horas**; semana nova atualizada e entregue logo após o treino de domingo. Horário exato de abertura/fechamento ainda precisa ser confirmado.
- Aprovação: Alex quer revisar e aprovar cada planilha antes de chegar ao aluno, pelo menos na fase inicial.
- WhatsApp atual: número pessoal do Alex. Automação futura deve usar número dedicado da assessoria, nunca o pessoal.
- Produtos recomendados: acessórios de atleta em geral (óculos, eletrólitos, meias, calção etc.), suplementação básica (creatina, beta-alanina, ômega-3, multivitamínico), relógio GPS Garmin Forerunner 55 e fone aberto QCY Crossky R70.
- Materiais prometidos e ainda não recebidos: prompt atual do Gemini, 5–10 planilhas recentes de níveis diferentes sem nomes e prints de Strava/mensagens de feedback.

## Metodologia confirmada

### Progressão e volume

- Progressão gradual, travada no que o aluno realmente entregou na semana anterior.
- Em geral, no máximo **+10% de volume semanal**.
- Nunca salto brusco porque o aluno fez um treino bom.
- Se o aluno fez mais que o planejado, segurar a progressão da semana seguinte.
- Se faltou ou fez bem menos, recalibrar a partir do entregue; nunca empilhar treino perdido na semana nova nem avançar como se tivesse feito tudo.

### Longão e recuperação

- Longão sobe aos poucos conforme foco, nível e distância-alvo.
- Em preparação para maratona, o longão pode chegar a **39 km**.
- Semana de recuperação/deload varia conforme foco da prova e condicionamento; entra quando o volume acumula ou antes de prova-alvo.
- Pelo menos **1–2 dias de descanso ou recuperação ativa** por semana.
- Dias de treino variam conforme nível e disponibilidade real; respeitar compromissos e viagens avisados.

### Ritmo e linguagem

- Combinar sensação de esforço **0–10**, pace de referência e frequência cardíaca quando houver relógio.
- Planilha simples e direta: aluno bate o olho e sabe se o dia é leve, moderado ou forte.
- Nada de jargão técnico pesado, texto engessado ou excesso de emoji.
- Tom direto e conversado, fácil de ler antes de sair para correr.

### Tipos de treino

- Rodagens leves, tiros/intervalados, tempo run, longões e fortalecimento paralelo na academia, com foco em core e prevenção de membros inferiores.
- Iniciante total: evitar tiros muito curtos/máximos e volume alto de intensidade no começo; prioridade é base, cadência e consistência.

### Dor

- **Leve, sem alterar a mecânica:** reduzir volume e intensidade na semana seguinte, tirar tiros/treinos fortes e reforçar mobilidade/fortalecimento.
- **Moderada, persiste no treino ou no dia seguinte:** pausar a corrida por alguns dias ou trocar por treino sem impacto, fortalecimento e Pilates, observando a evolução.
- **Forte ou altera a forma de correr:** pausar a corrida imediatamente e encaminhar para avaliação presencial antes de retomar qualquer planilha.
- A IA nunca diagnostica nem libera retorno; dor relevante sempre chama o Alex.

### Prova-alvo, prova-treino e pós-prova

- Semana de prova-alvo: reduzir volume em torno de **20–40%**, conforme a distância (5k, 10k, meia ou maratona), e reduzir intensidade.
- Meia e maratona: começar a aliviar de **7 a 14 dias antes**.
- Véspera: descanso ou trote solto bem leve de ativação, hidratação e rotina simples; nada novo.
- Pós-prova 5k/10k: **2–4 dias bem leves** antes de voltar a treino forte.
- Pós-meia/maratona: primeira semana de recuperação, com soltos leves, mobilidade e descanso, antes de retomar intensidade.
- Prova-treino: ajuste leve só nos dias imediatamente antes e depois; manter a estrutura da semana, sem polimento completo.

### Anamnese do aluno novo

- Objetivo principal.
- Histórico real de corrida, para não nivelar errado quem já corre há algum tempo.
- Rotina e dias disponíveis.
- Compromissos e viagens.
- Histórico de lesões.
- Se faz academia ou Pilates junto.

### Regras inquebráveis

- Nunca ignorar a rotina real: nada de treino em dia que o aluno avisou que vai viajar ou não pode.
- Nunca errar leitura de métricas ou nivelamento. Exemplo citado pelo Alex: IA confundir pace **6:34** com **3:34** ou tratar corredor experiente como iniciante total.
- Nunca inventar volume sem olhar o que foi entregue na semana anterior.
- Nunca enviar planilha sem aprovação do Alex na fase inicial.

## Tradução para o validador automático

Regras que o código deve conferir antes de liberar o botão de aprovar:

1. Volume planejado da semana ≤ volume entregue na semana anterior × 1,10, salvo justificativa explícita do Alex.
2. Nenhum treino em dia indisponível/viagem informado no check-in.
3. Pelo menos 1 dia de descanso ou recuperação ativa; padrão do aluno pode exigir 2.
4. Dor leve: sem tiros/treino forte e volume/intensidade reduzidos em relação à semana anterior.
5. Dor moderada: sem corrida forte; proposta deve ser pausa curta, sem impacto, fortalecimento ou Pilates, com alerta ao Alex.
6. Dor forte ou alteração de mecânica: bloquear geração de corrida e exigir ação do Alex/avaliação presencial.
7. Semana de prova-alvo: volume de treino entre 20% e 40% abaixo da referência definida, sem treino forte perto da prova e véspera descanso/ativação leve.
8. Pós-prova: bloquear intensidade forte dentro da janela de recuperação da distância.
9. Pace lido de print precisa ser confirmado pelo aluno e passar por faixa plausível do perfil; divergência grande bloqueia e pede conferência.
10. Sem check-in ou sem volume entregue conhecido: não gerar progressão no escuro; cair para o Alex.

## Pendências e decisões antes/durante a construção

- Arquivo de logo e fotos oficiais do Alex/Dalla Treinador.
- Domínio a registrar e quem será o dono administrativo das contas.
- Tempo médio atual por planilha, para medir economia real.
- Forma de cobrança atual e tolerância de atraso antes de pausar.
- Horário exato: quando abre o check-in, quando fecha o prazo de 24h e quando a planilha aprovada deve estar com o aluno.
- Escopo da V1: só corrida ou também registrar/mostrar fortalecimento de academia e Pilates? A consultoria atual inclui corrida e academia.
- Se ele já é afiliado Mercado Livre/Shopee e links reais dos produtos.
- Prompt atual do Gemini, planilhas de exemplo e prints prometidos.
- Números finos ainda abertos: progressão do longão por objetivo, critério/frequência do deload, redução exata de taper por distância e quantos dias de pausa na dor moderada.
- Mapear a escala de dor do check-in para leve/moderada/forte sem depender só do número: perguntar também se alterou a forma de correr e se persistiu no dia seguinte.
