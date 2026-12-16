# FluentMiles

Abra dist/index.html ou o HTML avulso no Chrome. Testar sem chave abre uma aula fixa sobre memória com verificação por palavras-chave. A versão com IA usa OpenAI gpt-4.1-mini ou Gemini 3.5 Flash. A primeira geração requer acesso ao modelo e cota. Uma aula completa faz uma consulta para o conteúdo e uma por questão para o feedback. Cada continuação pode consumir novos créditos.

Organize os estudos em projetos, cada um com seu idioma de interação e preferências padrão de conteúdo. Ao iniciar um estudo, escolha o tamanho do texto e o número de questões; o histórico fica associado ao projeto.

## Desenvolvimento

Node 22.12+ e npm. Execute npm install e npm run dev. Para gerar arquivos estáticos execute npm run build. Sirva dist em HTTPS para testar no telefone. O armazenamento é separado por origem e o comportamento de file:// varia entre navegadores.

## Teste antes de correr

Use fones. Em primeiro plano, permita o microfone e aguarde a pergunta terminar para responder em uma frase curta. Diga “repetir” para ouvir a pergunta novamente. Ao fim diga “repetir” ou “nova” (em inglês, “repeat” ou “new”). Com silêncio ou falha de reconhecimento use Falar ou digite. Nova aprofunda o tema, Sair volta ao histórico. O app tenta manter a tela ligada, sem garantia no modo de economia ou ao bloquear. Sem suporte a segundo plano e sem modo offline garantido.

## Privacidade

MVP pessoal. A chave, nome, projetos, idioma e até 100 aulas concluídas ficam no localStorage em texto claro. Scripts da mesma origem podem acessar a chave. Use origem isolada, chave com limites e remova em Configurações após testar. Para apagar também projetos e histórico, limpe os dados do site. Estudos já existentes são migrados para um projeto “Estudos anteriores”. Não distribua uma chave compartilhada. Para produção, mova credenciais para um backend autenticado. Tema, perguntas e respostas são enviados ao provedor escolhido. O serviço de reconhecimento do navegador pode processar áudio remotamente. Evite conteúdo confidencial.

## Verificação

Com Playwright instalado e Chrome disponível, execute node test.cjs sobre a versão incluída em dist. O teste simula voz e HTTP, usa respostas digitadas e verifica histórico e continuação. Para testar em hardware, valide separadamente permissão, transcrição, áudio Bluetooth e suspensão do sistema.
