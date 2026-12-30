# Regras do projeto — Dalla Treinador

## Produto
- PWA mobile-first em português brasileiro para assessoria de corrida.
- Marca: Dalla Treinador; grupo local Discípulos de Leopoldo; Instagram @Dalla.treinador.
- Identidade: preto, branco e vermelho, com tema claro e escuro.
- Perfis: aluno, treinador e administrador.
- O aluno faz check-in semanal, cadastra provas e vê a planilha aprovada.
- A IA propõe a planilha; o treinador sempre aprova antes de o aluno ver.
- Dor/lesão relevante gera alerta e nunca é diagnosticada pela IA.
- Loja é vitrine de afiliados, sem checkout próprio.
- Linguagem da planilha: simples, direta e conversada; sem jargão pesado e sem excesso de emoji.

## Fontes de verdade
- `docs/desenho-completo.md`: desenho de produto e escopo.
- `docs/intake-alex.md`: operação, metodologia e regras confirmadas pelo treinador.
- `docs/plano-construcao.md`: ordem dos marcos e limites de cada etapa.
- O que estiver marcado como pendência nesses documentos não deve ser inventado.

## Arquitetura
- Next.js + TypeScript.
- Supabase Auth/Postgres/Storage com RLS em todas as tabelas.
- Gemini somente em código de servidor; resposta validada por esquema.
- Regras duras de treino em código determinístico e testes.
- Nenhum segredo no repositório ou no navegador.
- Não usar API do Strava para alimentar IA sem autorização escrita do Strava.

## Segurança e privacidade
- Aluno acessa somente os próprios dados.
- Dados de saúde exigem consentimento e finalidade clara.
- Logs não registram senha, chave, print ou observação sensível completa.
- Pagamento fica no gateway; nunca salvar cartão.
- Automação de WhatsApp usa número dedicado da assessoria, nunca número pessoal.

## Qualidade
- Toda regra de negócio nova precisa de teste.
- Toda tela precisa funcionar em celular pequeno, tema claro e escuro.
- Não duplicar check-in, planilha ou notificação por aluno/semana.
- Resultado ambíguo de envio nunca dispara reenvio automático.
- Antes de concluir uma tarefa, rodar lint, testes e build; relatar o que foi testado.
- Trabalhar em tarefas pequenas, uma por marco, sem construir funcionalidades de marcos futuros sem pedido explícito.
