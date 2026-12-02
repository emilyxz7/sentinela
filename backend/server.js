
function lerBanco() {
    criarBancoSeNaoExistir();

    try {
        const conteudo = fs.readFileSync(DB_FILE, "utf8");

        if (!conteudo.trim()) {
            throw new Error("O arquivo db.json está vazio.");
        }

        const banco = JSON.parse(conteudo);

        if (!banco || typeof banco !== "object" || Array.isArray(banco)) {
            throw new Error("A estrutura do db.json é inválida.");
        }

        banco.usuarios = Array.isArray(banco.usuarios)
            ? banco.usuarios
            : [];

        banco.pacientes = Array.isArray(banco.pacientes)
            ? banco.pacientes
            : [];

        banco.triagens = Array.isArray(banco.triagens)
            ? banco.triagens
            : [];

        banco.consultas = Array.isArray(banco.consultas)
            ? banco.consultas
            : [];

        banco.tv_historico = Array.isArray(banco.tv_historico)
            ? banco.tv_historico
            : [];

        if (
            !banco.tv_chamada ||
            typeof banco.tv_chamada !== "object" ||
            Array.isArray(banco.tv_chamada)
        ) {
            banco.tv_chamada = {};
        }

        return banco;

    } catch (erro) {
        console.error("ERRO AO LER O BANCO DE DADOS:", erro);
        throw erro;
    }
}
