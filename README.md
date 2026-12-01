# Registros de Uso de IA

## Descrição
API que cataloga como empresas, escolas e pessoas utilizam Inteligência Artificial, com finalidade e possíveis riscos.

### Funcionalidades
- [RF001] CRUD de usuários
- [RF002] Login
- [RF003] CRUD de usoia
- [RF004] Resumo: contagem total por nível de risco (baixo, médio e alto)

## Diagrama de Classes
![Diagrama de Classes](./docs/diagrama_classes.png)

## MER DER
![MER DER](./docs/der_uso_ia.png)

### MER DER lógico
![MER DER lógico](./docs/mer_der_logico.png)

## Tecnologias
- Node.js
- Express
- MariaDB (XAMPP)
- mysql2
- cors
- dotenv

## Estrutura
```
backend_usos_ia/
├── db/script.sql
├── docs/
├── src/
│   ├── config/db.js
│   ├── controllers/
│   ├── models/
│   └── routes/
├── .env.example
├── .gitignore
├── package.json
└── server.js
```

## Passo a passo para testar
1. Instale o [Node.js](https://nodejs.org) e o XAMPP.
2. No XAMPP, inicie o **MySQL**.
3. Execute o arquivo `db/script.sql` (Shell, phpMyAdmin ou HeidiSQL). Ele apaga e recria o banco `usos_ia`.
4. No terminal, dentro da pasta do projeto:
```bash
npm install
npm run dev
```
5. Se o seu banco tiver senha ou outra porta, copie `.env.example` para `.env` e ajuste.
6. No Insomnia ou Postman, importe `docs/colecao_testes.json` e execute as requisições na ordem.

> Os ids `4` (usuário) e `6` (usoia) valem para um banco recém-criado pelo script. Se forem diferentes, ajuste a URL.
>
> Os usuários do script usam a senha `senha123`.

## Rotas
Endereço base: `http://localhost:3000`

| Ação | Método | Rota | Body (JSON) |
|---|---|---|---|
| Cadastrar usuário | `POST` | `/usuarios/cadastrar` | `{"nome": "Maria Silva", "email": "maria@email.com", "senha": "123456"}` |
| Login | `POST` | `/usuarios/login` | `{"email": "maria@email.com", "senha": "123456"}` |
| Listar usuários | `GET` | `/usuarios/listar` | - |
| Buscar usuário | `GET` | `/usuarios/buscar/4` | - |
| Atualizar usuário | `PATCH` | `/usuarios/atualizar/4` | `{"nome": "Maria Silva Santos"}` |
| Excluir usuário | `DELETE` | `/usuarios/excluir/4` | - |
| Cadastrar (usoia) | `POST` | `/usosia/cadastrar` | `{"usuarioId": 1, "sistema": "Tradutor automatico", "tipo": "Escola", "finalidade": "Traduzir textos", "tecnologia": "IA generativa", "nivelRisco": "Alto", "revisaoHumana": true}` |
| Listar (usoia) | `GET` | `/usosia/listar` | - |
| Buscar (usoia) | `GET` | `/usosia/buscar/6` | - |
| Atualizar (usoia) | `PATCH` | `/usosia/atualizar/6` | `{"nivelRisco": "Medio"}` |
| Excluir (usoia) | `DELETE` | `/usosia/excluir/6` | - |
| Resumo (usoia) | `GET` | `/usosia/resumo` | - |

Resposta do resumo com os dados iniciais do script:
```json
{ "Baixo": 3, "Medio": 2, "Alto": 0 }
```

## Prints dos testes

### Usuários

**Cadastrar usuário**

![Cadastrar usuário](./docs/cadastro.png)

**Login**

![Login](./docs/login.png)

**Listar usuários**

![Listar usuários](./docs/listar.png)

**Buscar usuário**

![Buscar usuário](./docs/buscar.png)

**Atualizar usuário**

![Atualizar usuário](./docs/patch.png)

**Excluir usuário**

![Excluir usuário](./docs/delete.png)

### Uso de IA

**Cadastrar uso de IA**

![Cadastrar uso de IA](./docs/cadastrarusoia.png)

**Listar usos de IA**

![Listar usos de IA](./docs/listarusodeia.png)

**Buscar uso de IA**

![Buscar uso de IA](./docs/buscarusodeia.png)

**Atualizar uso de IA**

![Atualizar uso de IA](./docs/patchusodeia.png)

**Excluir uso de IA**

![Excluir uso de IA](./docs/deleteusodeia.png)

**Resumo (contagem por nível de risco)**

![Resumo (contagem por nível de risco)](./docs/usodeiaresumo.png)
