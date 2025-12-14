
```markdown
## InvestSmart Frontend

Interface visual para o sistema de gestão de ativos InvestSmart. Desenvolvida seguindo o conceito de SPA (Single Page Application) com design limpo e responsivo.

## Tecnologias

* **HTML5** & **CSS3** (Design Customizado)
* **JavaScript (ES6+)** (Fetch API para consumo de dados)
* **Nginx** (Servidor Web no Docker)
* **Docker**

## Como Executar (Via Docker)

Este frontend foi projetado para consumir a API rodando em `localhost:5000`.

1.  **Clone o repositório:**
    ```bash
    git clone [https://github.com/seu-usuario/front-controle-de-acao.git](https://github.com/leoromariz/front-controle-acaoV2.0.git)
    cd front-controle-de-acao
    ```

2.  **Construa a imagem:**
    ```bash
    docker build -t investsmart-front .
    ```

3.  **Execute o container:**
    ```bash
    docker run -d -p 80:80 --name investsmart-front-container investsmart-front
    ```

4.  **Acesse o Dashboard:**
    Abra no navegador: [http://localhost](http://localhost)

