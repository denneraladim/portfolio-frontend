# language: pt
Funcionalidade: Contato pelo WhatsApp
  O formulário abre a conversa no WhatsApp com a mensagem pronta.

  Cenário: Enviar uma mensagem
    Quando abro a página "/contatos"
    E preencho "Seu nome" com "Pessoa Teste"
    E preencho "Sua mensagem" com "Vamos conversar?"
    E clico em "Enviar via WhatsApp"
    Então o WhatsApp abre com a mensagem de "Pessoa Teste"

  Cenário: Formulário vazio não é enviado
    Quando abro a página "/contatos"
    E clico em "Enviar via WhatsApp"
    Então vejo o texto "Informe seu nome"
    E vejo o texto "Escreva sua mensagem"
    E o WhatsApp não é aberto
