# Exercício 1: API de Dados e Persistência - Jogos de Tabuleiro

Este módulo contém uma API de dados robusta desenvolvida em Node.js/Express, documentada via Swagger, e suportada por uma base de dados MongoDB. O ambiente foi totalmente contentorizado recorrendo a Docker e Docker Compose para garantir portabilidade e facilidade de avaliação.

## 1. Persistência de Dados e Setup da Base de Dados

A persistência é assegurada por um servidor MongoDB rodando internamente num contentor Docker. 

### Desenho do Modelo (Mongoose Schema)
O modelo de dados foi desenhado mapeando rigorosamente a estrutura encontrada no dataset `jogos.json`. Para acomodar e garantir a integridade dos identificadores textuais nativos do dataset (ex: `"catan"`, `"spirit-island"`):
- O campo primário `_id` foi explicitamente definido como `String` nas opções do Mongoose, desativando a conversão automática para `ObjectId`.
- Manteve-se o campo `id` correspondente para compatibilidade total com as rotas de procura e com os métodos `POST` e `PUT`.

### Inicialização e Povoamento da Base de Dados
Para automatizar o setup para o docente, utilizou-se o mecanismo nativo do MongoDB no Docker mapeando o ficheiro local `jogos.json` para a pasta `/docker-entrypoint-initdb.d/` dentro do contentor. 
Desta forma, o MongoDB efetua o `mongoimport` de forma autónoma e automática durante o primeiro arranque do ecossistema, desde que o volume de dados esteja virgem.

#### Nota Técnica sobre o Processo de Desenvolvimento (Resolução de Erros de Importação)
Durante a fase de desenvolvimento em ambiente Windows (PowerShell), o comando de importação manual padrão (`< jogos.json`) falhou devido à forma como a PowerShell gere nativamente o redirecionamento de ficheiros. 
Para contornar esta limitação e validar a persistência em tempo real com volumes já inicializados, recorreu-se a duas abordagens cirúrgicas de sucesso:
1. **Abordagem de Cópia Direta:** Injeção do ficheiro diretamente para a memória do contentor através do utilitário de cópia (`docker cp jogos.json mongoEW:/tmp/jogos.json`) seguido da execução do `mongoimport` apontando para o caminho interno do contentor.
2. **Abordagem por Pipeline da PowerShell:** Redirecionamento limpo de fluxo usando o comando `Get-Content jogos.json -Raw | docker exec -i ...` para forçar a correta leitura binária do array JSON para dentro da shell do MongoDB.

---

## 2. Respostas Textuais Pedidas (Queries)

As respostas às queries de interrogação sobre o dataset exigidas pelo enunciado foram testadas e validadas diretamente na shell do MongoDB (`mongosh`). Os comandos executados encontram-se estruturados no ficheiro `queries.txt`, resumindo-se nas seguintes lógicas:

1. **Quantos jogos de tabuleiro estão registados na BD?**
   Utilização do método `.countDocuments()` na coleção.
2. **Quantos jogos têm o número mínimo de jogadores igual ou superior a 3?**
   Filtro com operador de comparação `{ minPlayers: { $gte: 3 } }`.
3. **Quais os títulos dos jogos que contêm a mecânica "Dice Rolling"?**
   Procura em profundidade dentro do array de objetos de mecânicas `{ "mecanicas.name": "Dice Rolling" }` projetando apenas o campo `name`.
4. **Lista as categorias de jogos ordenadas alfabeticamente e sem repetições.**
   Uso do método `.distinct("category")` combinado com a ordenação nativa do JavaScript ou agregação.
5. **Produz uma query que liste os jogos que ganharam prémios depois de 2010.**
   Filtro no array de subdocumentos `{ "premios.year": { $gt: 2010 } }`.

---

## 3. Instruções de Execução

O ecossistema está preparado para ser lançado com um único comando, tratando de criar as redes internas, volumes persistentes, povoar a base de dados e compilar o código do servidor Node.js.

### Pré-requisitos
- Docker e Docker Desktop instalados e operacionais.
- Garantir que as portas `17000` (API) e `27017` (MongoDB se exposta) não estão ocupadas por outros serviços locais.

### Passo a Passo 

1. **Navegar para a pasta do exercício:**
   ```bash
   cd ex1

Garantir uma limpeza de volumes anteriores (Recomendado para repor o estado inicial virgem):

Bash
docker compose down -v
Compilar e levantar os serviços em background:

Bash
docker compose up --build -d
Verificar o estado dos contentores:

Bash
docker compose ps
Devem constar dois contentores ativos: api_jogos e mongoEW.

4. Teste dos Requisitos (Endpoints)
Assim que os contentores estiverem ativos, a documentação interativa Swagger UI fica imediatamente disponível no exterior através do browser.

Interface de Testes Swagger: Acede a http://localhost:17000/api-docs

A partir desta interface, o docente poderá testar e validar com facilidade todos os requisitos funcionais exigidos:

GET /jogos: Devolve a listagem estruturada. Permite usar o parâmetro de filtragem por editora (ex: preencher o campo opcional editora com Z-Man Games).

GET /jogos/:id: Recuperação de registos individuais por string de ID (ex: introduzir catan ou spirit-island para testar a robustez contra erros de cast).

GET /jogos/autores: Devolve a lista ordenada de autores.

GET /jogos/categorias: Devolve a lista ordenada de categorias.

POST /jogos: Criação de novos jogos. O Swagger inclui um modelo de exemplo pronto a enviar. (Nota: submeter o mesmo ID duas vezes gerará um erro estruturado de chave duplicada 11000, provando as regras de integridade da API).

PUT /jogos/:id: Edição parcial de dados de um jogo existente.

DELETE /jogos/:id: Remoção permanente de um registo através do seu ID textual.

# Exercício 2: A Minha Lista de Leituras

Esta solução implementa uma aplicação Full-Stack para gestão de uma lista de leituras, utilizando uma arquitetura assente em contentores Docker.

## Estrutura do Repositório
* `/api`: Servidor Express, modelos Mongoose, Dockerfile e lógica de negócio.
* `/nginx`: Interface estática (`index.html`) servida pelo Nginx.
* `docker-compose.yml`: Orquestração de serviços (API, MongoDB, Nginx).
* `dataset.json`: Ficheiro com os dados iniciais para povoar a base de dados.

## Persistência e Setup da Base de Dados
A persistência dos dados é garantida pelo MongoDB. O setup e o povoamento inicial da base de dados foram realizados através da cópia e importação manual do dataset para o contentor:

1. O ficheiro `dataset.json` é mapeado/copiado para a raiz do contentor do MongoDB através dos volumes do Docker.
2. É executado o utilitário `mongoimport` dentro do contentor para ler esse ficheiro e estruturar os dados na coleção correta.

## Como Executar e Povoar
Certifica-te de que tens o Docker Desktop a correr.

1. Abre o terminal na pasta raiz (`ex2/`).
2. Constrói e inicia os serviços:
   ```bash
   docker compose up --build -d

Importa o dataset inicial para o MongoDB executando o seguinte comando:

**Bash**
docker compose exec mongo mongoimport --db livraria --collection livros --file /dataset.json --jsonArray

Reinicia o serviço da API para garantir o estabelecimento correto da ligação após a criação da coleção:

**Bash**
docker compose restart api

Acesso aos Serviços
Interface Web: http://localhost:19021
API de Dados: http://localhost:19020/api/livros
