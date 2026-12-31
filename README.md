# Dalla Treinador — app

Web app/PWA da assessoria de corrida Dalla Treinador: check-in semanal do aluno, cadastro de provas, planilha proposta por IA seguindo a metodologia do treinador, aprovação manual do treinador e vitrine de produtos recomendados.

Este repositório começa pelo Marco 0 — fundação técnica. Leia `AGENTS.md`, `docs/desenho-completo.md`, `docs/intake-alex.md` e `docs/plano-construcao.md` antes de implementar qualquer funcionalidade.

## Marco 0

A página provisória usa Next.js com App Router e TypeScript. O tema inicial segue o sistema e o botão salva a escolha no navegador. Não há autenticação ou serviços externos integrados.

### Desenvolvimento local

Use Node.js 24 e npm 11. Na raiz do projeto, execute:

```sh
npm ci
npm run dev
```

Abra http://localhost:3000 no computador. A página e os estilos ficam em `src/app`, os componentes em `src/components` e os testes em `tests`.

### Verificação

```sh
npm run lint
npm test
npm run build
npm start -- -H 0.0.0.0 -p 3000
```

Pare o servidor de desenvolvimento antes de iniciar o de produção na mesma porta. Para testar no celular, abra o preview HTTP da porta 3000 com a conta proprietária do ambiente. Confira a página em modo retrato, toque no ícone de lua ou sol, recarregue e verifique se o tema escolhido permanece. Toque novamente para voltar.

### Variáveis de ambiente futuras

Nenhuma variável é necessária no Marco 0. Nomes previstos para as etapas de integração:

- `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` para a conexão pública do cliente Supabase com RLS.
- `GEMINI_API_KEY` apenas no servidor.

Guarde valores locais em `.env.local`, ignorado pelo Git. Nunca use o prefixo `NEXT_PUBLIC_` em segredos. As variáveis de WhatsApp e pagamento dependem dos provedores escolhidos nos marcos correspondentes.

### Qualidade e preview

Use `npm run format` para aplicar o Prettier. Em pushes e pull requests, o GitHub Actions executa `npm ci`, `npm run format:check`, lint, testes e build com Node.js 24.

Para testar no Codex, habilite a porta 3000 em **Edit Environment → HTTP Previews** e aplique a configuração à conversa. Com o servidor de produção em execução, abra o link HTTPS fornecido pelo ambiente. Após uma alteração, pare o servidor, gere um novo build e reinicie para testar a atualização. Para desenvolvimento com recarga automática, use `CODEX_PREVIEW_HOST=nome-do-host npm run dev -- -H 0.0.0.0 -p 3000`, substituindo o nome pelo host exato do preview, sem protocolo ou caminho.
