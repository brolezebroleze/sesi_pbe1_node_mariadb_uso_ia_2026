const usoiaModel = require("../models/usoia.model");

const campos = [
    "usuarioId",
    "sistema",
    "tipo",
    "finalidade",
    "tecnologia",
    "nivelRisco",
    "revisaoHumana",
];
const obrigatorios = ["usuarioId", "sistema", "finalidade", "tecnologia"];
const opcoes = {
    tipo: ["Empresa", "Escola", "Outros"],
    nivelRisco: ["Baixo", "Medio", "Alto"],
};

const filtrar = (body = {}) => {
    const dados = {};
    campos.forEach((campo) => {
        if (body[campo] !== undefined) {
            dados[campo] = body[campo];
        }
    });
    return dados;
};

const validar = (dados) => {
    for (const campo in dados) {
        if (dados[campo] === null || dados[campo] === "") {
            return `${campo} não pode ficar vazio`;
        }
    }

    for (const campo in opcoes) {
        if (
            dados[campo] !== undefined &&
            !opcoes[campo].includes(dados[campo])
        ) {
            return `${campo} deve ser: ${opcoes[campo].join(", ")}`;
        }
    }

    if (
        dados.revisaoHumana !== undefined &&
        typeof dados.revisaoHumana !== "boolean"
    ) {
        return "revisaoHumana deve ser true ou false";
    }

    return null;
};

const cadastrar = async (req, res) => {
    const dados = filtrar(req.body);
    const faltando = obrigatorios.filter((campo) => dados[campo] === undefined);
    if (faltando.length > 0) {
        return res
            .status(400)
            .json({ erro: `Campos obrigatórios: ${faltando.join(", ")}` });
    }

    const erro = validar(dados);
    if (erro) {
        return res.status(400).json({ erro });
    }

    const resposta = await usoiaModel.cadastrar(dados);

    res.status(201).json(resposta);
};

const listar = async (req, res) => {
    const resposta = await usoiaModel.listar();

    res.status(200).json(resposta);
};

const buscar = async (req, res) => {
    const resposta = await usoiaModel.buscar(req.params.id);
    if (resposta.length === 0) {
        return res.status(404).json({ erro: "Registro não encontrado" });
    }

    res.status(200).json(resposta);
};

const atualizar = async (req, res) => {
    const dados = filtrar(req.body);
    if (Object.keys(dados).length === 0) {
        return res
            .status(400)
            .json({ erro: "Nenhum campo válido para atualizar" });
    }

    const erro = validar(dados);
    if (erro) {
        return res.status(400).json({ erro });
    }

    const resposta = await usoiaModel.atualizar(dados, req.params.id);
    if (resposta.affectedRows === 0) {
        return res.status(404).json({ erro: "Registro não encontrado" });
    }

    res.status(200).json({ mensagem: "Registro atualizado" });
};

const excluir = async (req, res) => {
    const resposta = await usoiaModel.excluir(req.params.id);
    if (resposta.affectedRows === 0) {
        return res.status(404).json({ erro: "Registro não encontrado" });
    }

    res.status(204).end();
};

const resumo = async (req, res) => {
    const resposta = await usoiaModel.resumo();

    res.status(200).json(resposta);
};

module.exports = {
    cadastrar,
    listar,
    buscar,
    atualizar,
    excluir,
    resumo,
};
