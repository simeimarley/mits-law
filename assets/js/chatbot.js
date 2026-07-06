// assets/js/chatbot.js
import { SITE } from '../../config.js';

document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.getElementById('chat-toggle');
  const closeBtn = document.getElementById('chat-close');
  const panel = document.getElementById('chat-panel');
  const form = document.getElementById('chat-form');
  const input = document.getElementById('chat-input');
  const messagesContainer = document.getElementById('chat-messages');

  // Guardrail de segurança: Se desativado no config, limpa os elementos da tela
  if (!SITE.chatbot || !SITE.chatbot.enabled) {
    if (toggleBtn) toggleBtn.style.display = 'none';
    if (panel) panel.style.display = 'none';
    return;
  }

  // Inicializa a primeira mensagem do assistente virtual
  if (messagesContainer && messagesContainer.children.length === 0) {
    const mainBotMsg = document.createElement('div');
    mainBotMsg.className = 'msg msg--bot';
    mainBotMsg.textContent = SITE.chatbot.greeting || 'Olá! Como posso ajudar?';
    messagesContainer.appendChild(mainBotMsg);
  }

  // Abre o painel gerenciando acessibilidade e fluidez visual
  function abrirInterfaceChat() {
    panel.style.display = 'flex';
    toggleBtn.setAttribute('aria-expanded', 'true');
    setTimeout(() => panel.classList.add('is-active'), 10);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }

  // Fecha o painel aguardando o término da transição de opacidade do CSS
  function fecharInterfaceChat() {
    panel.classList.remove('is-active');
    toggleBtn.setAttribute('aria-expanded', 'false');
    setTimeout(() => {
      panel.style.display = 'none';
    }, 250);
  }

  // Listener inteligente baseado no estilo computado em tempo real pelo browser
  if (toggleBtn && panel) {
    toggleBtn.addEventListener('click', () => {
      const displayReal = window.getComputedStyle(panel).display;
      if (displayReal === 'none') {
        abrirInterfaceChat();
      } else {
        fecharInterfaceChat();
      }
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', fecharInterfaceChat);
  }

  // Atalho de usabilidade: Tecla ESC fecha o componente ativo
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && window.getComputedStyle(panel).display === 'flex') {
      fecharInterfaceChat();
    }
  });

  // Fluxo de envio de mensagens para o Proxy Serverless da Vercel
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const promptCru = input.value.trim();
      if (!promptCru) return;

      // Limpa o input imediatamente para dar sensação de velocidade (Gatilho UX)
      input.value = '';

      // Renderiza mensagem do usuário com segurança contra injeção de código
      const msgUsuario = document.createElement('div');
      msgUsuario.className = 'msg msg--user';
      msgUsuario.textContent = promptCru;
      messagesContainer.appendChild(msgUsuario);
      messagesContainer.scrollTop = messagesContainer.scrollHeight;

      // Feedback visual de carregamento (Typing Indicator)
      const loadingMsg = document.createElement('div');
      loadingMsg.className = 'msg msg--bot msg--typing';
      loadingMsg.textContent = 'Analisando dados...';
      messagesContainer.appendChild(loadingMsg);
      messagesContainer.scrollTop = messagesContainer.scrollHeight;

      // Escaneia os balões da tela para montar o histórico ordenado para a IA
      const historicoDom = Array.from(messagesContainer.querySelectorAll('.msg:not(.msg--typing)'));
      const corpoMensagens = historicoDom.map(el => ({
        role: el.classList.contains('msg--user') ? 'user' : 'assistant',
        content: el.textContent
      })).slice(-10); // Envia apenas as últimas 10 mensagens para não estourar o limite de tokens

      try {
        const respostaServidor = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: corpoMensagens })
        });

        loadingMsg.remove();

        if (!respostaServidor.ok) throw new Error();

        const dadosInjetados = await respostaServidor.json();
        
        const msgBot = document.createElement('div');
        msgBot.className = 'msg msg--bot';
        msgBot.textContent = dadosInjetados.reply || 'Desculpe, não consegui processar a informação.';
        messagesContainer.appendChild(msgBot);

      } catch (err) {
        loadingMsg.remove();
        const msgErro = document.createElement('div');
        msgErro.className = 'msg msg--bot';
        msgErro.textContent = 'Instabilidade temporária na rede jurídica. Caso prefira, clique no botão ao lado para falar diretamente via WhatsApp corporativo.';
        messagesContainer.appendChild(msgErro);
      }

      messagesContainer.scrollTop = messagesContainer.scrollHeight;
    });
  }
});