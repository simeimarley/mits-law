// /api/chat.js
const rateLimitMap = new Map();

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Método não permitido" });
  }

  // 1. Controle de Tráfego (Rate Limiting Dinâmico)
  const ip = req.headers["x-forwarded-for"] || req.socket.remoteAddress || "global";
  const currentTime = Date.now();
  const userRequests = rateLimitMap.get(ip) || [];
  
  const activeRequests = userRequests.filter(timestamp => currentTime - timestamp < 60000);
  
  if (activeRequests.length >= 20) {
    return res.status(429).json({ reply: "Limite de mensagens atingido. Por favor, aguarde um minuto para tentar novamente." });
  }
  
  activeRequests.push(currentTime);
  rateLimitMap.set(ip, activeRequests);

  // 2. Validação e Sanitização Defensiva
  const { messages } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Dados inválidos" });
  }

  // Corta strings longas e escapa caracteres perigosos
  const sanitizedMessages = messages.map(msg => ({
    role: msg.role === "user" ? "user" : "assistant",
    content: String(msg.content).slice(0, 500).replace(/</g, "&lt;").replace(/>/g, "&gt;")
  }));

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        messages: [
          { role: "system", content: "Você é o assistente virtual ético do escritório de advocacia do Dr. Simei Marley. Responda com formalidade, cortesia e clareza. Importante: Nunca emita pareceres jurídicos conclusivos ou prometa resultados. Sempre oriente o usuário a agendar uma consulta formal com o advogado para analisar o caso." },
          ...sanitizedMessages
        ],
        temperature: 0.4,
        max_tokens: 250
      })
    });

    if (!response.ok) throw new Error();

    const data = await response.json();
    return res.status(200).json({ reply: data.choices[0]?.message?.content });
  } catch (error) {
    return res.status(500).json({ error: "Falha na comunicação com o cérebro da IA" });
  }
}