# ⚖️ MITS Law — Landing Page Premium para Advocacia de Alto Padrão

[![Vercel Production](https://img.shields.io/badge/Production-Live-success?style=for-the-badge&logo=vercel)](https://mits-trainer.vercel.app)
[![Tech Stack](https://img.shields.io/badge/Stack-Vanilla_JS_%7C_Node.js-orange?style=for-the-badge)](https://mits-trainer.vercel.app)

Um ecossistema completo e leve desenvolvido especificamente para profissionais do setor jurídico que exigem alta autoridade, conversão qualificada de leads e total privacidade e segurança nos dados transmitidos. Desenvolvido pela **Marley IT Solutions**.

---

## 🚀 Como Customizar Este Projeto Para Outros Advogados

Mudar as informações estruturais do cliente leva menos de 2 minutos, sem necessidade de editar códigos complexos.

### 1. Dados de Conteúdo e Redes Sociais
Abra o arquivo raiz `config.js` e preencha as chaves do objeto `SITE`:
*   `lawyer.name`: Nome completo do Dr. ou do Escritório.
*   `lawyer.tagline`: Slogan principal (Se usar um ponto final `.`, o sistema quebra o texto e gera automaticamente o gradiente dourado corporativo).
*   `services`: Lista contendo `{ icon, title, desc }`. Ícones vetoriais suportados: `scale` (Balança), `briefcase` (Pasta) e `shield` (Escudo).

### 2. Substituição de Imagens
Substitua as mídias da pasta `/assets/img/` mantendo as seguintes especificações para preservar o SEO:
*   `hero.jpg`: Foto principal corporativa em alta definição (Otimize preferencialmente em formato `.webp`).

### 3. Integração com Inteligência Artificial (Groq API)
1. Crie seu token gratuito no painel de desenvolvedores da Groq Cloud.
2. Na sua conta da **Vercel**, entre no projeto e acerte o menu *Settings > Environment Variables*.
3. Cadastre a chave com o nome: `GROQ_API_KEY`
4. Realize um *Redeploy* para injetar de forma cega e segura a variável de ambiente no backend Node.js.