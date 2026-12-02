export function calcularEscala(
    largura: number,
    alturaDisponivel: number,
    alturaTela = 788
) {
    const escalaLargura = largura / 384;
    const escalaAltura = alturaDisponivel / alturaTela;

    return Math.min(escalaLargura, escalaAltura, 1.22);
}

export function paginaDeMissoes(total: number, pagina: number, porPagina = 3) {
    const totalPaginas = Math.max(1, Math.ceil(total / porPagina));
    const ultimaPagina = totalPaginas - 1;
    const atual = Math.max(0, Math.min(pagina, ultimaPagina));
    const inicio = atual * porPagina;
    const fim = (atual + 1) * porPagina;

    return { atual, totalPaginas, inicio, fim };
}

export function indicadorRolagem(
    visivel: number,
    conteudo: number,
    deslocamento: number
) {
    const maximo = Math.max(0, conteudo - visivel);
    const proporcao = (visivel * visivel) / Math.max(visivel, conteudo);
    const altura = Math.min(visivel, Math.max(24, proporcao));
    let posicao = 0;

    if (maximo > 0) {
        const partePercorrida = deslocamento / maximo;
        const parteLimitada = Math.max(0, Math.min(1, partePercorrida));
        posicao = parteLimitada * (visivel - altura);
    }

    return { mostrar: maximo > 0, altura, posicao };
}
