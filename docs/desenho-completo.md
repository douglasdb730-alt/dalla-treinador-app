# Web app de corrida do Alex — desenho completo

Desenho de produto preparado em 2026-12-30, a pedido de Douglas ("desenha o web app completo primeiro").
Nome/marca da assessoria ainda não informados: onde está "Alex Running" é placeholder para trocar pela marca real.
Nada foi construído em produção, nenhum aluno real, nenhum envio ativado. Dados de telas são de exemplo (Camila).

---

## 1. O produto em uma frase

Assessoria de corrida por assinatura (~R$ 40/mês) em que o aluno faz check-in semanal pelo celular, a IA monta a planilha da semana seguinte seguindo a metodologia do Alex, o Alex aprova em menos de 1 minuto por aluno, e o aluno recebe a planilha no app e no WhatsApp — com uma vitrine de produtos recomendados (links de afiliado Mercado Livre/Shopee) dentro do app.

### Quem usa

| Perfil | Quem é | O que precisa |
|---|---|---|
| Aluno | Iniciante a intermediário, corre 2–5x/semana, usa Strava/relógio ou só o celular | Saber o treino de hoje sem pensar, registrar a semana em 2 minutos, sentir que o Alex está olhando |
| Alex (treinador) | Corredor profissional, hoje monta tudo manual no Gemini + Docs | Aprovar planilhas rápido, ver alertas de dor/queda, não perder aluno por esquecimento |
| Douglas/Admin | Opera a automação | Ver saúde do sistema, custos, fila, erros; replicar para outros treinadores depois |

### Princípios de desenho

1. **Celular primeiro, PWA instalável** (ícone na tela inicial, sem loja de aplicativos, sem taxa Apple/Google).
2. **O treino de hoje é a tela inicial do aluno.** Nada de dashboard cheio: hoje, semana, check-in.
3. **Alex aprova antes de enviar** enquanto a taxa de aprovação sem edição não provar o contrário. Alerta de dor/lesão sempre passa por ele.
4. **Sem depender da API do Strava para IA** (política do Strava desde 2026-06-01 veda usar dado de API em aplicação de IA). Entrada é check-in estruturado + print enviado pelo próprio aluno, lido por visão com confirmação.
5. **WhatsApp é o canal de aviso, o app é a casa.** Planilha, histórico e loja vivem no app; WhatsApp chama de volta ("sua planilha chegou", "hora do check-in").
6. **Loja é vitrine de afiliado, não e-commerce.** Sem estoque, sem checkout próprio, com selo de publicidade.

---

## 2. Mapa do app

### Área pública (sem login)
- `/` Landing: proposta, como funciona (3 passos), preço R$ 40/mês, depoimentos (quando houver), CTA "Começar" → cadastro/pagamento; CTA "Já sou aluno" → login
- `/entrar` Login (e-mail + senha ou link mágico; Google opcional)
- `/cadastro` Cadastro + pagamento + onboarding

### Área do aluno (login)
- `/app` **Hoje**: treino do dia em destaque, semana resumida, avisos
- `/app/semana` **Minha semana**: planilha completa dia a dia, marcar feito/não fiz/dor
- `/app/checkin` **Check-in semanal**: formulário guiado em etapas
- `/app/evolucao` **Evolução**: km/semana, maior distância, pace, adesão, sequência de semanas
- `/app/loja` **Loja do Alex**: vitrine de afiliados por categoria
- `/app/perfil` **Perfil**: objetivo, prova-alvo, dias disponíveis, histórico de lesão, assinatura/pagamento, notificações, privacidade/excluir conta
- `/app/ajuda` Falar com o Alex (abre WhatsApp), dúvidas frequentes

Navegação do aluno: barra inferior fixa no celular com 5 itens — Hoje, Semana, Check-in (botão central em destaque quando pendente), Evolução, Loja. Perfil no avatar no topo.

### Área do Alex (login de treinador)
- `/treinador` **Fila de aprovação**: planilhas aguardando, ordenadas por alerta e antiguidade
- `/treinador/alunos` **Alunos**: lista com busca, status (em dia, sem check-in, alerta, inadimplente), ficha de cada aluno
- `/treinador/alunos/:id` Ficha: cadastro, objetivo, histórico de check-ins e planilhas, gráficos, observações do Alex, ações (pausar, mandar mensagem, gerar planilha manual)
- `/treinador/alertas` **Alertas**: dor relatada, queda de volume, 2 semanas sem check-in, pagamento vencido
- `/treinador/loja` **Vitrine**: cadastrar/editar produtos de afiliado, categorias, ordem, cliques
- `/treinador/metodologia` **Metodologia**: regras duras editáveis, prompt-mestre versionado, exemplos aprovados
- `/treinador/metricas` **Métricas**: alunos ativos, MRR, adesão média, taxa de aprovação sem edição, tempo médio de aprovação, cliques na loja
- `/treinador/config` Número de WhatsApp, horários de envio, textos-modelo, assinatura/preço

Navegação do Alex: menu lateral no desktop, barra inferior no celular (Fila, Alunos, Alertas, Loja, Mais). A fila é a tela inicial dele.

---

## 3. Telas do aluno, em detalhe

### 3.1 Hoje (`/app`)
- Saudação com nome + data; faixa de status da semana ("Semana 6 rumo aos 10k — prova em 38 dias")
- **Card do treino de hoje** (o elemento maior da tela): tipo (ex.: "Rodagem leve"), distância/tempo, pace-alvo ou zona, instrução curta do Alex ("conversando, sem forçar"), botão grande **"Fiz esse treino"** e link discreto "Não consegui / senti dor"
- Se hoje é descanso: card de descanso com o próximo treino e dica de recuperação
- Mini-semana: 7 bolinhas (feito, hoje, próximo, descanso, faltou)
- Aviso contextual quando houver: check-in pendente, planilha nova, pagamento vencendo, recomendação da loja (no máximo 1 por vez, nunca acima do treino)
- Estados: sem planilha ainda ("Sua primeira planilha chega após o check-in de domingo"), aguardando aprovação ("O Alex está revisando sua semana"), assinatura pausada

### 3.2 Minha semana (`/app/semana`)
- Cabeçalho: período, volume total planejado, foco da semana em uma frase ("Semana de construção: longão sobe para 8 km")
- Lista dia a dia (seg–dom): tipo de treino, distância/tempo, pace/zona, detalhe expansível (aquecimento, tiros, desaquecimento), status
- Cada treino passado: marcar **Feito / Parcial / Não fiz** + esforço percebido (1–10) + dor (sim/não + onde) em 3 toques
- Botão "Baixar PDF" e "Receber no WhatsApp" (a planilha bonita com a marca, para quem gosta de guardar/imprimir)
- Semanas anteriores acessíveis por setas; semana futura só aparece após aprovação

### 3.3 Check-in semanal (`/app/checkin`)
Formulário em etapas, uma pergunta por tela no celular, barra de progresso, salvando rascunho:
1. "Como foi sua semana?" — treinos feitos de quantos planejados (pré-preenchido pelos registros da semana, aluno só confirma)
2. Km total da semana + maior distância + pace médio do longão (campos numéricos grandes; botão "enviar print do Strava/relógio" que lê a imagem e preenche, aluno confirma antes de seguir)
3. Esforço percebido (escala visual 1–10)
4. "Sentiu alguma dor?" — Não / Sim → onde (mapa simples de opções: joelho, canela, panturrilha, pé, quadril, outro), intensidade 1–10, dor durante ou depois
5. Sono e disposição (duas escalas rápidas)
6. Próxima semana: dias disponíveis (tocar nos dias), algum compromisso/viagem, prova chegando?
7. Observação livre (texto ou áudio transcrito — opcional)
8. Revisão e envio → tela de confirmação: "Recebido! O Alex revisa e sua planilha chega até [dia/hora combinado]" + o que acontece agora

Regras: check-in abre no dia combinado (ex.: domingo 18h) com aviso no WhatsApp; lembrete único se não fizer em 24h; sem check-in, sem planilha nova automática — cai na fila do Alex como alerta, não gera no escuro.

### 3.4 Evolução (`/app/evolucao`)
- Gráfico de km por semana (últimas 12), maior distância, pace do longão, adesão (% de treinos feitos)
- Marcos: primeira semana completa, maior longão, sequência de check-ins, contagem para a prova-alvo
- Linguagem de incentivo, nunca de culpa: semana fraca mostra "semana de recuperação também é treino", não vermelho de erro
- Km acumulado do tênis atual (aluno informa o tênis; sistema soma os km) — é o gatilho honesto da recomendação de troca na loja

### 3.5 Loja do Alex (`/app/loja`)
- Título e curadoria: "O que eu uso e indico" — cada produto com foto, nome, preço aproximado (com data da consulta), **o porquê em uma linha na voz do Alex**, selo "Mercado Livre" ou "Shopee", botão "Ver oferta" (link de afiliado, abre fora do app)
- Categorias: Tênis, Suplementos, Relógios/GPS, Vestuário, Prova (gel, número de peito, etc.)
- Recomendação personalizada no topo quando houver motivo real: "Seu tênis passou de 550 km" / "Faltam 3 semanas para sua prova" — sempre com o motivo escrito, nunca oferta solta
- Aviso fixo e visível: "Links de afiliado: você paga o mesmo preço e o Alex recebe uma comissão. Publicidade."
- Sem carrinho, sem login de compra, sem preço garantido dentro do app

### 3.6 Perfil e assinatura (`/app/perfil`)
- Objetivo (5k/10k/21k/42k/saúde), prova-alvo e data, dias e horários preferidos, nível, histórico de lesão, restrições médicas declaradas
- Assinatura: plano, próximo vencimento, forma de pagamento, cancelar/pausar sem precisar falar com ninguém (e oferta de pausa antes do cancelamento)
- Notificações: lembrete de treino, check-in, ofertas da loja (opt-in separado para oferta; desligar oferta não desliga o essencial)
- Privacidade: ver dados guardados, exportar, excluir conta e dados (LGPD), termos e consentimento de dado de saúde

### 3.7 Onboarding (primeira entrada)
1. Cadastro e pagamento (Pix/cartão recorrente)
2. Questionário inicial guiado: objetivo, experiência (já corre? quanto? pace confortável), dias/semana, horário, lesão atual/passada, liberação médica quando aplicável, tênis atual e km estimado
3. Consentimento claro: dado de saúde, uso para montar planilha, quem vê (só o Alex), IA envolvida com revisão do treinador
4. Instalar o app (PWA) + conectar WhatsApp para avisos (opt-in)
5. "Sua primeira semana": ou planilha inicial gerada e aprovada pelo Alex, ou data combinada do primeiro check-in

---

## 4. Telas do Alex, em detalhe

### 4.1 Fila de aprovação (`/treinador`) — a tela mais importante do produto
- Lista de planilhas aguardando: foto/nome, objetivo, semana, **alertas em destaque** (dor no joelho 6/10; volume +18%; 2 faltas), tempo esperando
- Abrir um aluno mostra, lado a lado no desktop e empilhado no celular:
  - Resumo do check-in (números + observação do aluno + print se enviou)
  - Últimas 4 semanas em mini-gráfico (km, adesão, dor)
  - Planilha proposta dia a dia, editável inline (tocar num treino e ajustar distância/pace/tipo)
  - "Por que assim" — justificativa curta da IA ligando dado e regra ("longão mantido em 8 km porque relatou dor leve na canela")
  - Conferência automática de regras: volume dentro do teto ✓, descanso respeitado ✓, progressão do longão ✓ — item fora da regra bloqueia o aprovar até ajustar ou justificar
- Ações: **Aprovar e enviar** (botão principal), **Editar** (inline), **Refazer com instrução** (campo curto: "segura o volume, ela viajou"), **Falar com aluno** (WhatsApp)
- Toda edição dele fica registrada com o motivo — é o material para ajustar a metodologia e subir a aprovação sem edição
- Meta de desenho: aprovar um aluno sem alerta em menos de 1 minuto no celular

### 4.2 Alunos e ficha
- Lista com filtros: todos, sem check-in, com alerta, inadimplentes, novos; busca por nome
- Ficha: tudo do aluno num lugar (cadastro, objetivo, prova, lesão, gráficos, check-ins, planilhas enviadas, pagamentos, observações privadas do Alex)
- Ações: pausar aluno, gerar planilha fora do ciclo, mandar mensagem, ajustar objetivo/dias

### 4.3 Alertas
- Dor/lesão relatada (prioridade máxima, com intensidade e histórico)
- Queda brusca de volume ou adesão; 2 semanas sem check-in (risco de churn)
- Pagamento vencido/falhou; aluno novo aguardando primeira planilha
- Cada alerta resolve com ação registrada (falei com aluno, ajustei planilha, pausei) — alerta sem dono não some sozinho

### 4.4 Vitrine (loja)
- Cadastrar produto: nome, foto, categoria, link de afiliado (ML/Shopee), preço de referência, "por que indico" (obrigatório — sem isso não publica)
- Ordenar por categoria, ativar/desativar, ver cliques por produto e por aluno (clique, não venda: venda aparece no painel do programa de afiliado)
- Regras de recomendação automática editáveis: km do tênis para sugerir troca, dias antes da prova para kit prova, intervalo de reposição de suplemento — sempre com opt-in do aluno para oferta

### 4.5 Metodologia
- Regras duras em linguagem simples e editável: teto de aumento de volume semanal (%), progressão máxima do longão, semana de recuperação a cada N semanas, o que fazer com dor por faixa de intensidade, treinos proibidos por nível, zonas de pace/FC
- Prompt-mestre versionado (quem mudou, quando, o que mudou; voltar versão anterior)
- Exemplos-ouro: planilhas aprovadas que servem de referência de formato e tom
- Botão "testar com aluno de exemplo": roda a geração com dados fictícios e mostra o resultado sem enviar nada

### 4.6 Métricas
- Alunos ativos, novos, cancelamentos, MRR, inadimplência
- Adesão média, check-ins no prazo, tempo médio de aprovação, % aprovado sem edição (o termômetro para um dia automatizar o envio de quem não tem alerta)
- Cliques na loja por categoria; custo de IA/WhatsApp do mês

---

## 5. Identidade visual (direção, trocar pela marca real)

- **Sensação:** esporte sério e acolhedor ao mesmo tempo — performance sem intimidar quem está começando
- **Cores (placeholder):** fundo claro quente, tinta quase-preta azulada, cor de ação energética (laranja/coral de corrida), verde só para "feito/confirmado", âmbar para alerta leve, vermelho só para dor/risco. Modo escuro automático
- **Tipografia:** sans forte e legível, números grandes para distância/pace (é o que o aluno lê correndo, com sol na tela)
- **Componentes:** cards com cantos arredondados, botões grandes de toque (mín. 48px), escalas visuais em vez de campos frios, gráficos simples de barra/linha sem poluição
- **Foto do Alex** presente nos momentos de confiança (boas-vindas, planilha aprovada, loja) — o aluno paga pelo treinador, não pelo app
- Acessibilidade: contraste AA, fonte mínima 16px no corpo, funciona bem em Android simples e conexão fraca (PWA leve, cache da semana atual offline)

## 6. Fluxos e automações (n8n por trás)

1. **Ciclo semanal:** abre check-in → aviso WhatsApp → aluno envia → IA gera com contexto (cadastro + 4–8 semanas + regras + exemplos) → conferência automática de regras → fila do Alex → aprovado → app + PDF + aviso WhatsApp. Trava anti-duplicação por aluno/semana; resultado ambíguo nunca reenvia sozinho.
2. **Lembretes:** treino do dia (horário que o aluno escolheu, opt-in), check-in pendente (1 lembrete), prova chegando (semana da prova com orientações do Alex).
3. **Pagamento:** vencimento próximo, falhou (aviso + carência combinada), pausado/cancelado (para planilha e lembrete, mantém histórico).
4. **Loja:** gatilhos de recomendação (km do tênis, prova próxima, reposição) geram card no app; WhatsApp de oferta só com opt-in específico, segmentado e com frequência máxima combinada — mensagem de marketing na API oficial custa R$ 0,3217, utilidade/serviço R$ 0,035 (tabela Meta Brasil desde 2026-10-01).
5. **Alertas internos:** fila parada há X horas, erro de geração, WhatsApp desconectado — aviso para Alex/Douglas, nunca silêncio.

## 7. Dados (modelo resumido)

- `alunos` (cadastro, objetivo, prova, nível, lesão, dias, status da assinatura)
- `provas` (aluno, data, distância/tipo, nome/cidade, prioridade prova-alvo ou prova-treino, tempo-objetivo, status: confirmada/realizada/cancelada, resultado)
- `checkins` (semana, km, longão, pace, esforço, dor onde/intensidade, sono, disposição, dias disponíveis, observação, print)
- `planilhas` (aluno, semana, foco, status: gerada/aguardando/aprovada/enviada, versão da metodologia, justificativa da IA)
- `treinos` (planilha, dia, tipo, distância/tempo, pace/zona, detalhe, status feito/parcial/não fiz, esforço, dor)
- `aprovacoes` (quem aprovou, editou o quê, motivo, tempo até aprovar)
- `produtos_afiliados` + `cliques_loja` (produto, aluno, origem do clique)
- `assinaturas/pagamentos`, `alertas`, `notificacoes` (o que foi enviado, por qual canal, quando — com trava anti-duplicação)
- `metodologia` (regras, prompt versionado, exemplos-ouro)

Stack sugerida (a confirmar na construção): PWA em Next.js, banco/auth Supabase (Postgres), n8n existente orquestrando IA (Gemini via API) e WhatsApp, PDF gerado no servidor, hospedagem Vercel ou infraestrutura atual do Douglas. Piloto pode rodar em planos gratuitos; produção comercial, da ordem de US$ 45/mês de fixo (Supabase Pro + Vercel Pro) + centavos de IA/WhatsApp por aluno.

## 8. Segurança, LGPD e limites da IA

- Consentimento explícito para dado de saúde; finalidade única (montar e ajustar o treino); acesso só do Alex e de quem ele autorizar; exportar/excluir pelo próprio aluno
- IA não diagnostica, não trata, não prescreve remédio/suplemento como tratamento: dor relevante segura/reduz carga pela regra do Alex e chama o Alex; sinal de alerta sério orienta procurar profissional de saúde
- Suplemento na loja é recomendação comercial marcada como publicidade, não prescrição
- Login seguro, dados de pagamento só no gateway (nunca no nosso banco), backup automático, registro de quem viu/editou o quê

## 9. Escopo: o que entra em cada versão

**V1 (lançar):** landing + cadastro/pagamento, onboarding, Hoje/Semana/Check-in/Evolução/Perfil do aluno, **calendário de provas do aluno com prova-alvo alimentando a geração da planilha (seção 11)**, fila de aprovação + alunos + alertas do Alex, ciclo semanal completo com WhatsApp de aviso, PDF da planilha, loja vitrine simples com cliques medidos.

**V2:** recomendação automática da loja por gatilho, áudio no check-in, importação de arquivo do relógio (GPX/FIT), métricas avançadas, envio automático opcional para aluno sem alerta (se a taxa de aprovação sem edição justificar), página pública de resultados/depoimentos.

**Depois, se a base pedir:** classificados entre alunos (mural moderado, sem pagamento na plataforma), planos diferentes (básico/premium com mais contato), outros treinadores na mesma plataforma (vira SaaS), app nas lojas.

**Fora de escopo de propósito:** rede social/feed, GPS próprio de corrida, chat interno completo (WhatsApp resolve), checkout próprio de produtos.

## 10. Para construir (ordem sugerida)

1. Fechar marca/nome, domínio e identidade com o Alex; coletar intake (alunos hoje, planilhas de exemplo, prompt atual, regras duras, como cobra hoje, afiliado ML/Shopee já tem?)
2. Protótipo clicável das telas principais para o Alex aprovar o desenho (aluno + fila dele)
3. Base: auth, banco, onboarding, telas do aluno com dados de exemplo
4. Ciclo semanal: check-in → IA → conferência de regras → fila → aprovação → entrega app/WhatsApp/PDF, testado com aluno fictício e depois com 3–5 alunos reais voluntários
5. Pagamento recorrente e regras de pausa/inadimplência
6. Loja vitrine + medição de cliques
7. Lançar para a base atual, medir aprovação sem edição e tempo do Alex por aluno; só então discutir automação de envio e V2

Critério de sucesso da V1: Alex aprova a semana de um aluno sem alerta em <1 min; aluno faz check-in em <2 min; nenhuma planilha sai sem aprovação; nenhuma duplicação de envio; custo variável por aluno/mês abaixo de R$ 2.

---

## 11. Calendário de provas e prova-alvo (pedido do Alex, 2026-12-30)

Origem: áudio do Alex transcrito por Douglas. Hoje ele precisa mandar mensagem todo domingo perguntando "como foi o treino, vai ter prova essa semana?" porque, se há prova no fim de semana seguinte, ele não pode mandar treinar forte a semana inteira — precisa reduzir a carga para o aluno desempenhar bem. Isso trava a produção de treinos dele. A função abaixo elimina essa pergunta manual.

### Como o aluno cadastra
- Botão "Adicionar prova" em Hoje/Evolução/Perfil e pergunta fixa no check-in de domingo: **"Tem prova nas próximas 2 semanas?"** (Sim/Não; se sim, abre o cadastro ali mesmo)
- Campos: data, distância/tipo (5k, 10k, meia-maratona, maratona, outra), nome da prova/cidade (opcional), **prioridade** — prova-alvo (quer desempenhar, vale taper completo) ou prova-treino (vai participar sem mirar tempo, ajuste leve) — e tempo-objetivo (opcional)
- Pode cadastrar várias provas futuras; editar/cancelar a qualquer momento; depois da prova, o app pede o resultado (tempo, como se sentiu) no check-in seguinte

### Como isso muda a planilha (regras do Alex, editáveis na Metodologia)
- A geração da semana sempre enxerga as provas dos próximos 21 dias; prova dentro da semana da planilha entra como o "treino" daquele dia
- **Semana da prova-alvo:** redução de volume e intensidade conforme a regra do Alex por distância (ex.: maratona/meia pede taper mais longo que 5k/10k), nada de treino forte perto do dia, véspera descanso ou ativação leve, longão substituído pela prova
- **Semana da prova-treino:** ajuste menor, sem sacrificar o ciclo — a prova entra como treino de qualidade da semana
- **Pós-prova:** semana seguinte começa em recuperação proporcional à distância/esforço relatado, antes de retomar a progressão
- Conferência automática na fila: planilha de semana de prova-alvo acima do teto de volume/intensidade definido bloqueia o aprovar, igual às outras regras duras
- A justificativa "por que assim" cita a prova: "volume reduzido porque domingo tem meia-maratona (prova-alvo)"

### O que o Alex vê
- Na fila de aprovação, selo visível no aluno: "🏁 Prova domingo — 21k, prova-alvo" e contagem regressiva
- Tela/agenda de provas: todos os alunos com prova nos próximos 30 dias, agrupados por fim de semana — ele enxerga de uma vez quem precisa de taper
- Alertas: prova cadastrada a menos de 7 dias da data (tarde para taper ideal), prova-alvo sem tempo-objetivo, aluno com prova e dor relatada na mesma semana
- Ele pode ajustar prioridade/distância pela ficha do aluno se o aluno cadastrou errado

### Efeitos colaterais bons
- A mensagem de domingo dele vira automática e estruturada: o check-in pergunta como foi a semana **e** se tem prova chegando; ele só recebe a fila pronta para aprovar
- Contagem regressiva para a prova-alvo vira elemento de motivação em Hoje/Evolução ("faltam 16 dias para sua meia")
- Gatilho honesto da loja: kit prova (gel, meia, número de peito) a ~3 semanas da prova-alvo, com opt-in
- Resultado da prova alimenta a evolução e a próxima meta — e vira depoimento com permissão do aluno

Perguntas para o Alex sobre esta função: quanto ele reduz volume/intensidade na semana de cada distância (5k/10k/21k/42k), quantos dias de taper para meia/maratona, o que ele manda na véspera, e quantos dias de recuperação depois de cada prova. Essas respostas viram as regras padrão editáveis.
