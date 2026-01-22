const express = require('express');
const bodyParser = require('body-parser');
const twilio = require('twilio');

const app = express();
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// Configurações do CEEJA (seus dados)
const ceejaInfo = {
  saudacao: "Olá! 👋 Seja bem-vindo ao CEEJA.",
  datas: {
    inicioMatriculas: "02/02/2026",
    inicioAulas: "09/02/2026"
  },
  descricao: "É uma escola do Estado com frequência flexível, projetada para quem precisa concluir os estudos e conciliar a escola com trabalho e família.",
  funcionamento: [
    "Sem 'Séries': Você se matricula nas disciplinas que faltam",
    "Estudo Individualizado: Você estuda no seu ritmo",
    "Frequência Livre: Só vem para dúvidas ou avaliações",
    "Avaliação: Passou na prova? Já avança"
  ],
  regras: [
    "Idade Mínima: 18 anos",
    "Frequência: 1 vez por mês obrigatória",
    "Não assinamos termos de estágio",
    "Não é permitido trazer crianças ou acompanhantes"
  ],
  documentacao: {
    fundamental: [
      "02 Fotos 3x4 recentes",
      "Histórico Escolar original",
      "RG e CPF (não aceitamos CNH)",
      "Certidão de Nascimento",
      "Comprovante de residência"
    ],
    medio: [
      "02 Fotos 3x4 recentes",
      "Histórico do Ensino Fundamental completo",
      "Certificado de conclusão do Fundamental",
      "RG e CPF",
      "Certidão de Nascimento",
      "Comprovante de residência"
    ]
  },
  horarios: [
    "Segunda: 11h30 às 19h00",
    "Terça: 11h30 às 19h00",
    "Quarta: 09h50 às 17h45",
    "Quinta: 08h10 às 15h00",
    "Sexta: 09h50 às 13h30"
  ],
  endereco: "R: Guarujá, 1159 - Jardim Paulistano, Ribeirão Preto - SP"
};

// Função para gerar resposta
function gerarResposta(mensagem) {
  const msg = mensagem.toLowerCase();
  
  if (msg.includes('oi') || msg.includes('olá') || msg.includes('ola')) {
    return `${ceejaInfo.saudacao}\n\nDigite um número:\n1️⃣ Datas importantes\n2️⃣ Como funciona\n3️⃣ Documentação\n4️⃣ Horários\n5️⃣ Regras\n6️⃣ Endereço\n7️⃣ Falar com humano`;
  }
  
  if (msg.includes('1') || msg.includes('data')) {
    return `📅 DATAS IMPORTANTES:\n\n🚨 Início das Matrículas: ${ceejaInfo.datas.inicioMatriculas}\n📚 Início das aulas: ${ceejaInfo.datas.inicioAulas}`;
  }
  
  if (msg.includes('2') || msg.includes('funciona')) {
    return `🎓 COMO FUNCIONA:\n\n${ceejaInfo.descricao}\n\n${ceejaInfo.funcionamento.join('\n')}`;
  }
  
  if (msg.includes('3') || msg.includes('documento')) {
    return `📂 DOCUMENTAÇÃO:\n\n📍 Fundamental:\n${ceejaInfo.documentacao.fundamental.join('\n')}\n\n📍 Ensino Médio:\n${ceejaInfo.documentacao.medio.join('\n')}`;
  }
  
  if (msg.includes('4') || msg.includes('horário') || msg.includes('horario')) {
    return `⏰ HORÁRIOS:\n\n${ceejaInfo.horarios.join('\n')}`;
  }
  
  if (msg.includes('5') || msg.includes('regra')) {
    return `⚠️ REGRAS:\n\n${ceejaInfo.regras.join('\n')}`;
  }
  
  if (msg.includes('6') || msg.includes('endereço') || msg.includes('endereco')) {
    return `📍 ENDEREÇO:\n\n${ceejaInfo.endereco}`;
  }
  
  if (msg.includes('7') || msg.includes('humano')) {
    return `👤 Para falar com um atendente, ligue para (16) 99999-9999 durante o horário de atendimento.`;
  }
  
  return `🤖 Não entendi sua mensagem. Por favor, digite um número:\n1️⃣ Datas importantes\n2️⃣ Como funciona\n3️⃣ Documentação\n4️⃣ Horários\n5️⃣ Regras\n6️⃣ Endereço\n7️⃣ Falar com humano`;
}

// Rota para receber mensagens do WhatsApp
app.post('/webhook', (req, res) => {
  const incomingMsg = req.body.Body;
  const from = req.body.From;
  
  console.log(`Mensagem de ${from}: ${incomingMsg}`);
  
  const resposta = gerarResposta(incomingMsg);
  
  const twiml = new twilio.twiml.MessagingResponse();
  twiml.message(resposta);
  
  res.writeHead(200, {'Content-Type': 'text/xml'});
  res.end(twiml.toString());
});

// Rota inicial
app.get('/', (req, res) => {
  res.send('Chatbot do CEEJA está funcionando!');
});

// Iniciar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});