const con = require("../config/db");

const cadastrar = async (dados) => {
    const [resultado] = await con.query("INSERT INTO usoia SET ?;", [dados]);

    return {
        id: resultado.insertId,
        ...dados,
    };
};

const listar = async () => {
    const [resultado] = await con.query("SELECT * FROM usoia;");

    return resultado;
};

const buscar = async (id) => {
    const [resultado] = await con.query("SELECT * FROM usoia WHERE id = ?;", [
        id,
    ]);

    return resultado;
};

const atualizar = async (dados, id) => {
    const [resultado] = await con.query("UPDATE usoia SET ? WHERE id = ?;", [
        dados,
        id,
    ]);

    return resultado;
};

const excluir = async (id) => {
    const [resultado] = await con.query("DELETE FROM usoia WHERE id = ?;", [
        id,
    ]);

    return resultado;
};

const resumo = async () => {
    const [resultado] = await con.query(
        `
            SELECT nivelRisco, COUNT(*) AS total
            FROM usoia
            GROUP BY nivelRisco;
        `,
    );

    const resumo = {
        Baixo: 0,
        Medio: 0,
        Alto: 0,
    };
    resultado.forEach((linha) => {
        resumo[linha.nivelRisco] = Number(linha.total);
    });

    return resumo;
};

module.exports = {
    cadastrar,
    listar,
    buscar,
    atualizar,
    excluir,
    resumo,
};
