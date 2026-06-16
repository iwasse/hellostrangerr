# 💖 Date Comigo? (Hello Stranger)

Um projeto divertido, fofo e romântico construído em React para fazer um convite irrecusável para um date! (fundação do projeto feita através do loveable e atualizada por mim)

## ✨ Funcionalidades

* **O Botão Fujão:** O botão "Não" foge do cursor, tornando (quase) impossível de ser clicado para recusar o convite.
* **Chuva de Corações:** Uma animação adorável de partículas de corações disparada assim que a pessoa clica em "Sim!".
* **Integração com Calendly:** Após aceitar, a pessoa é redirecionada para uma tela com o widget do Calendly embutido, onde ela pode escolher o melhor dia e horário para o encontro.
* **Design Responsivo:** Fofura e responsividade garantidas tanto no celular quanto no computador.

## 🚀 Tecnologias Utilizadas

* **[React](https://reactjs.org/)** com **[TypeScript](https://www.typescriptlang.org/)**
* **[TanStack Router](https://tanstack.com/router)** para o roteamento entre o convite e o agendamento
* **[Tailwind CSS](https://tailwindcss.com/)** para o estilo da página e animações fluidas
* **[Lucide React](https://lucide.dev/)** para a iconografia
* **Iframe do Calendly** para o agendamento

## 🛠️ Como executar localmente

1. Certifique-se de ter o Node.js instalado na sua máquina.
2. Abra o terminal na pasta do projeto e instale as dependências executando:
   ```bash
   npm install
   ```
3. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
4. Abra o navegador no endereço local indicado no terminal (geralmente `http://localhost:5173` ou `8080`).

## 🎨 Personalizando para você

Se quiser usar este projeto para fazer o seu próprio convite, é muito simples:

1. **Imagens:** Adicione os seus GIFs ou fotos de gatinhos na pasta `src/assets/` e importe-os.
2. **Textos:** Altere a frase principal ou os botões editando o arquivo `src/routes/index.tsx`.
3. **Calendly:** Substitua o link do calendário pela **sua** URL do Calendly no arquivo `src/routes/agendar.tsx` (modifique a variável `calendlyUrl`).

Feito com muito ❤️ e código!