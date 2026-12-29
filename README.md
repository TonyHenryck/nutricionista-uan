# Mapa de Dietas UPA

App estático (HTML único) para o mapa de dietas, com login e sincronização via **Supabase**, hospedado na **Vercel**.

## Estrutura
- `index.html` – o app (mesmo sistema original; `localStorage` continua como cache/offline)
- `sync.js` – login (e-mail/senha), salvamento e atualização em tempo real
- `supabase-config.js` – URL e anon key do seu projeto
- `supabase/schema.sql` – tabela + RLS (só usuários logados)
- `vendor/supabase.js` – supabase-js 2.120.1 (empacotado, sem CDN)

## 1. Supabase
1. Crie o projeto em supabase.com.
2. SQL Editor → cole e rode `supabase/schema.sql`.
3. Authentication → Users → **Add user** (um por pessoa da equipe).
4. Authentication → Sign In / Providers → **desligue** "Allow new users to sign up" (são dados de pacientes).
5. Settings → API → copie *Project URL* e *anon public key* para `supabase-config.js` e faça commit.

## 2. Vercel
1. vercel.com → Add New Project → importe `TonyHenryck/nutricionista-uan`.
2. Framework: *Other*; sem build command; output = raiz. Deploy.

## 3. Domínio nutricionista.oceanenia.com.br
1. Vercel → Project → Settings → Domains → adicione `nutricionista.oceanenia.com.br`.
2. No DNS de `oceanenia.com.br` crie: **CNAME** `nutricionista` → `cname.vercel-dns.com` (ou o valor que a Vercel mostrar).
3. Aguarde a propagação; o HTTPS é emitido automaticamente.

## Créditos

- Bichinhos do cabeçalho da Maternidade (`img/bichos.webp`): pacote de sprites "cat and dog" enviado pelo responsável do projeto, redimensionado e reunido numa folha.
- Sons de miado e latido (`sons/`): "Animals & Creatures, Free 40-Sound Sampler", de AHTu20 (uso livre em apps; crédito apreciado).
- Filhote do cabeçalho: arte (`img/filhote.webp`) criada pela equipe com IA; latido (`sons/filhote.ogg`) do pacote "Animals & Creatures, Free 40-Sound Sampler", de AHTu20 (`puppy_bark_01`).
- Cenário do card da Maternidade (`img/cerejeiras.webp`): lago com cerejeiras e montanha, 64 quadros de animação enviados pela equipe, reunidos numa folha.
- Cenário do card da UPA (`img/campo.webp`): campo florido ao nascer do sol, 64 quadros de animação enviados pela equipe, reunidos numa folha.
- Fundo da tela de escolha da área (`img/fundo-mar.mp4` e `img/fundo-mar.webp`): vídeo em pixel art do mar ao pôr do sol enviado pela equipe, comprimido para a web (sem áudio).
