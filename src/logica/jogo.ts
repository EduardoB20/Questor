import {
    FormularioMissao,
    FormularioPergunta,
    MissaoPersonalizada,
    Pergunta,
    PerguntaCampanha,
    missoes,
    perguntasIniciais
} from "../dados/perguntas";

export type EstadoJogo = {
    perguntas: PerguntaCampanha[];
    personalizadas: MissaoPersonalizada[];
    missoesCampanha?: {
        id: number;
        nome: string;
    }[];
};

type ItemComId = {
    id: number;
};

type ItemComConclusao = {
    concluida: boolean;
};

export function criarEstadoInicial(): EstadoJogo {
    return {
        perguntas: perguntasIniciais.map(pergunta => ({
            ...pergunta,
            alternativas: [...pergunta.alternativas]
        })),
        personalizadas: []
    };
}

export function missoesOficiais(estado: EstadoJogo) {
    if (estado.missoesCampanha) {
        return estado.missoesCampanha;
    }

    return missoes;
}

export function perguntasDaMissao(estado: EstadoJogo, missaoId: number) {
    return estado.perguntas.filter(pergunta => pergunta.missaoId === missaoId);
}

export function missaoConcluida(estado: EstadoJogo, missaoId: number) {
    const perguntas = perguntasDaMissao(estado, missaoId);

    return (
        perguntas.length > 0 && perguntas.every(pergunta => pergunta.concluida)
    );
}

export function missaoDisponivel(estado: EstadoJogo, missaoId: number) {
    return (
        missoesOficiais(estado).some(missao => missao.id === missaoId) &&
        estado.perguntas.some(pergunta => pergunta.missaoId === missaoId)
    );
}

export function contarConcluidas(perguntas: ItemComConclusao[]) {
    return perguntas.filter(pergunta => pergunta.concluida).length;
}

export function totalMissoesConcluidas(estado: EstadoJogo) {
    return missoesOficiais(estado).filter(missao =>
        missaoConcluida(estado, missao.id)
    ).length;
}

export function listarMissoes(estado: EstadoJogo) {
    return [
        ...missoesOficiais(estado).map(missao => ({
            ...missao,
            pessoal: false,
            concluida: missaoConcluida(estado, missao.id)
        })),
        ...estado.personalizadas.map(missao => ({
            id: missao.id,
            nome: missao.nome,
            pessoal: true,
            concluida: missao.concluida
        }))
    ];
}

export function listarGerenciamento(estado: EstadoJogo) {
    const missoes = listarMissoes(estado);

    return missoes.map(missao => {
        let perguntas: Pergunta[];

        if (missao.pessoal) {
            const personalizada = estado.personalizadas.find(item => {
                return item.id === missao.id;
            })!;
            perguntas = personalizada.perguntas;
        } else {
            perguntas = perguntasDaMissao(estado, missao.id);
        }

        return { ...missao, perguntas };
    });
}

export function validarPergunta(dados: FormularioPergunta) {
    if (!dados.texto.trim()) {
        return "Preencha a pergunta.";
    }

    if (
        dados.alternativas.length !== 5 ||
        dados.alternativas.some(a => !a.trim())
    ) {
        return "Preencha as cinco alternativas.";
    }

    if (
        !Number.isInteger(dados.correta) ||
        dados.correta < 0 ||
        dados.correta > 4
    ) {
        return "Selecione a resposta correta.";
    }

    return null;
}

export function validarFormulario(dados: FormularioMissao) {
    if (!dados.nome.trim()) {
        return "Preencha o nome da missão.";
    }

    if (!dados.perguntas.length) {
        return "Adicione pelo menos uma pergunta.";
    }

    for (let indice = 0; indice < dados.perguntas.length; indice++) {
        const pergunta = dados.perguntas[indice];
        const erro = validarPergunta(pergunta);

        if (erro) {
            return `Pergunta ${indice + 1}: ${erro}`;
        }
    }

    return null;
}

export function salvarPergunta(
    missoes: MissaoPersonalizada[],
    id: number | null,
    dados: FormularioMissao
): MissaoPersonalizada[] {
    if (validarFormulario(dados)) {
        return missoes;
    }

    const perguntas = dados.perguntas.map((pergunta, indice) => ({
        id: indice + 1,
        texto: pergunta.texto.trim(),
        alternativas: pergunta.alternativas.map(a => a.trim()),
        correta: pergunta.correta,
        concluida: false,
        resposta: null
    }));
    const nome = dados.nome.trim();

    if (id !== null) {
        return missoes.map(item => {
            if (item.id !== id) {
                return item;
            }

            let iguais = item.perguntas.length === perguntas.length;

            if (iguais) {
                iguais = perguntas.every((pergunta, indice) => {
                    const antiga = item.perguntas[indice];

                    if (pergunta.texto !== antiga.texto) {
                        return false;
                    }

                    if (pergunta.correta !== antiga.correta) {
                        return false;
                    }

                    return pergunta.alternativas.every(
                        (alternativa, posicao) => {
                            return alternativa === antiga.alternativas[posicao];
                        }
                    );
                });
            }

            if (iguais) {
                return { ...item, nome };
            }

            return { ...item, nome, perguntas, concluida: false };
        });
    }

    const proximoId = Math.max(0, ...missoes.map(item => item.id)) + 1;

    return [...missoes, { id: proximoId, nome, perguntas, concluida: false }];
}

export function salvarMissaoOficial(
    estado: EstadoJogo,
    id: number,
    dados: FormularioMissao
): EstadoJogo {
    if (!missaoDisponivel(estado, id) || validarFormulario(dados)) {
        return estado;
    }

    const antigas = perguntasDaMissao(estado, id);
    const editada = salvarPergunta(
        [
            {
                id,
                nome: missoesOficiais(estado).find(missao => missao.id === id)!
                    .nome,
                perguntas: antigas,
                concluida: missaoConcluida(estado, id)
            }
        ],
        id,
        dados
    )[0];
    const iguais = editada.perguntas === antigas;
    let proximo =
        Math.max(0, ...estado.perguntas.map(pergunta => pergunta.id)) + 1;
    let perguntas = estado.perguntas;

    if (!iguais) {
        const outrasPerguntas = estado.perguntas.filter(pergunta => {
            return pergunta.missaoId !== id;
        });
        const novasPerguntas = editada.perguntas.map(pergunta => {
            const novaPergunta = { ...pergunta, id: proximo, missaoId: id };
            proximo++;

            return novaPergunta;
        });
        perguntas = outrasPerguntas.concat(novasPerguntas);
    }

    return {
        ...estado,
        perguntas,
        missoesCampanha: missoesOficiais(estado).map(missao => {
            if (missao.id === id) {
                return { ...missao, nome: editada.nome };
            }

            return missao;
        })
    };
}

export function excluirPergunta<T extends ItemComId>(
    perguntas: T[],
    id: number
): T[] {
    return perguntas.filter(item => item.id !== id);
}

export function excluirMissaoOficial(
    estado: EstadoJogo,
    id: number
): EstadoJogo {
    if (!missaoDisponivel(estado, id)) {
        return estado;
    }

    return {
        ...estado,
        missoesCampanha: missoesOficiais(estado).filter(
            missao => missao.id !== id
        ),
        perguntas: estado.perguntas.filter(pergunta => pergunta.missaoId !== id)
    };
}

export function mudarConclusao<T extends Pergunta>(
    perguntas: T[],
    id: number
): T[] {
    return perguntas.map(item => {
        if (item.id === id) {
            return { ...item, concluida: !item.concluida, resposta: null };
        }

        return item;
    });
}

export function mudarConclusaoPersonalizada(
    missoes: MissaoPersonalizada[],
    id: number
): MissaoPersonalizada[] {
    return missoes.map(missao => {
        if (missao.id === id) {
            return {
                ...missao,
                concluida: !missao.concluida,
                perguntas: missao.perguntas.map(pergunta => ({
                    ...pergunta,
                    concluida: !missao.concluida,
                    resposta: missao.concluida ? null : pergunta.resposta
                }))
            };
        }

        return missao;
    });
}

export function mudarConclusaoOficial(
    estado: EstadoJogo,
    id: number
): EstadoJogo {
    if (!missaoDisponivel(estado, id)) {
        return estado;
    }

    const concluida = !missaoConcluida(estado, id);

    return {
        ...estado,
        missoesCampanha: missoesOficiais(estado),
        perguntas: estado.perguntas.map(pergunta => {
            if (pergunta.missaoId === id) {
                return {
                    ...pergunta,
                    concluida,
                    resposta: concluida ? pergunta.resposta : null
                };
            }

            return pergunta;
        })
    };
}

export function responderPergunta<T extends Pergunta>(
    perguntas: T[],
    id: number,
    resposta: number
): T[] {
    return perguntas.map(item => {
        if (
            item.id === id &&
            !item.concluida &&
            Number.isInteger(resposta) &&
            resposta >= 0 &&
            resposta < item.alternativas.length
        ) {
            return { ...item, concluida: true, resposta };
        }

        return item;
    });
}

export function responderCampanha(
    estado: EstadoJogo,
    id: number,
    resposta: number
): EstadoJogo {
    const pergunta = estado.perguntas.find(pergunta => pergunta.id === id);

    if (
        !pergunta ||
        pergunta.concluida ||
        !missaoDisponivel(estado, pergunta.missaoId)
    ) {
        return estado;
    }

    if (
        perguntasDaMissao(estado, pergunta.missaoId).find(
            pergunta => !pergunta.concluida
        )?.id !== id ||
        !Number.isInteger(resposta) ||
        resposta < 0 ||
        resposta >= pergunta.alternativas.length
    ) {
        return estado;
    }

    return {
        ...estado,
        perguntas: responderPergunta(estado.perguntas, id, resposta)
    };
}

export function responderPersonalizada(
    estado: EstadoJogo,
    missaoId: number,
    perguntaId: number,
    resposta: number
): EstadoJogo {
    const missao = estado.personalizadas.find(item => item.id === missaoId);
    const pergunta = missao?.perguntas.find(item => !item.concluida);

    if (
        !missao ||
        missao.concluida ||
        !pergunta ||
        pergunta.id !== perguntaId ||
        !Number.isInteger(resposta) ||
        resposta < 0 ||
        resposta > 4
    ) {
        return estado;
    }

    const perguntas = responderPergunta(missao.perguntas, perguntaId, resposta);

    return {
        ...estado,
        personalizadas: estado.personalizadas.map(item => {
            if (item.id === missaoId) {
                return {
                    ...item,
                    perguntas,
                    concluida: perguntas.every(pergunta => pergunta.concluida)
                };
            }

            return item;
        })
    };
}

export function reiniciarMissao(
    estado: EstadoJogo,
    id: number,
    pessoal = false
): EstadoJogo {
    if (pessoal) {
        if (
            !estado.personalizadas.some(
                missao => missao.id === id && missao.concluida
            )
        ) {
            return estado;
        }

        return {
            ...estado,
            personalizadas: estado.personalizadas.map(missao => {
                if (missao.id === id) {
                    return {
                        ...missao,
                        concluida: false,
                        perguntas: missao.perguntas.map(pergunta => ({
                            ...pergunta,
                            concluida: false,
                            resposta: null
                        }))
                    };
                }

                return missao;
            })
        };
    }

    if (!missaoConcluida(estado, id)) {
        return estado;
    }

    return {
        ...estado,
        perguntas: estado.perguntas.map(pergunta => {
            if (pergunta.missaoId === id) {
                return { ...pergunta, concluida: false, resposta: null };
            }

            return pergunta;
        })
    };
}

export function restaurarEstado(valor: string | null): EstadoJogo {
    const inicial = criarEstadoInicial();

    if (!valor) {
        return inicial;
    }

    try {
        const salvo = JSON.parse(valor);

        if (!salvo || typeof salvo !== "object") {
            return inicial;
        }

        const antigas: PerguntaCampanha[] = Array.isArray(salvo.perguntas)
            ? salvo.perguntas
            : [];
        const interrompidas = new Set<number>();
        let perguntas = inicial.perguntas.map(pergunta => {
            const antiga = antigas.find(a => a?.id === pergunta.id);

            if (
                !interrompidas.has(pergunta.missaoId) &&
                antiga?.concluida === true &&
                Number.isInteger(antiga.resposta) &&
                antiga.resposta! >= 0 &&
                antiga.resposta! < 5
            ) {
                return {
                    ...pergunta,
                    concluida: true,
                    resposta: antiga.resposta
                };
            }

            interrompidas.add(pergunta.missaoId);

            return pergunta;
        });
        const personalizadas: MissaoPersonalizada[] = [];

        if (Array.isArray(salvo.personalizadas)) {
            for (const pergunta of salvo.personalizadas) {
                if (
                    !pergunta ||
                    !Number.isSafeInteger(pergunta.id) ||
                    pergunta.id < 1 ||
                    personalizadas.some(x => x.id === pergunta.id) ||
                    typeof pergunta.nome !== "string" ||
                    !pergunta.nome.trim()
                ) {
                    continue;
                }

                const antigas = Array.isArray(pergunta.perguntas)
                    ? pergunta.perguntas
                    : [pergunta];

                if (
                    !antigas.length ||
                    antigas.some(
                        (perguntaSalva: any) =>
                            !perguntaSalva ||
                            typeof perguntaSalva.texto !== "string" ||
                            !Array.isArray(perguntaSalva.alternativas) ||
                            perguntaSalva.alternativas.some(
                                (a: unknown) => typeof a !== "string"
                            ) ||
                            validarPergunta(perguntaSalva)
                    )
                ) {
                    continue;
                }

                let pendente = false;
                const perguntas: Pergunta[] = antigas.map(
                    (perguntaSalva: any, indice: number) => {
                        const concluida =
                            !pendente && perguntaSalva.concluida === true;

                        if (!concluida) {
                            pendente = true;
                        }

                        const resposta =
                            concluida &&
                            Number.isInteger(perguntaSalva.resposta) &&
                            perguntaSalva.resposta >= 0 &&
                            perguntaSalva.resposta < 5
                                ? perguntaSalva.resposta
                                : null;

                        return {
                            id: indice + 1,
                            texto: perguntaSalva.texto,
                            alternativas: [...perguntaSalva.alternativas],
                            correta: perguntaSalva.correta,
                            concluida,
                            resposta
                        };
                    }
                );
                personalizadas.push({
                    id: pergunta.id,
                    nome: pergunta.nome,
                    perguntas,
                    concluida: perguntas.every(
                        perguntaSalva => perguntaSalva.concluida
                    )
                });
            }
        }

        if (Array.isArray(salvo.missoesCampanha)) {
            const oficiais: {
                id: number;
                nome: string;
            }[] = [];
            const restauradas: PerguntaCampanha[] = [];

            for (const missao of salvo.missoesCampanha) {
                if (
                    !missao ||
                    !missoes.some(o => o.id === missao.id) ||
                    oficiais.some(o => o.id === missao.id) ||
                    typeof missao.nome !== "string" ||
                    !missao.nome.trim()
                ) {
                    continue;
                }

                const grupo = antigas.filter(
                    pergunta => pergunta?.missaoId === missao.id
                );

                if (
                    !grupo.length ||
                    grupo.some(
                        pergunta =>
                            !Number.isSafeInteger(pergunta.id) ||
                            pergunta.id < 1 ||
                            grupo.filter(
                                perguntaSalva =>
                                    perguntaSalva.id === pergunta.id
                            ).length !== 1 ||
                            restauradas.some(
                                perguntaSalva =>
                                    perguntaSalva.id === pergunta.id
                            ) ||
                            typeof pergunta.texto !== "string" ||
                            !Array.isArray(pergunta.alternativas) ||
                            pergunta.alternativas.some(
                                a => typeof a !== "string"
                            ) ||
                            validarPergunta(pergunta)
                    )
                ) {
                    continue;
                }

                let pendente = false;

                for (const pergunta of grupo) {
                    const concluida = !pendente && pergunta.concluida === true;

                    if (!concluida) {
                        pendente = true;
                    }

                    const resposta =
                        concluida &&
                        Number.isInteger(pergunta.resposta) &&
                        pergunta.resposta! >= 0 &&
                        pergunta.resposta! < 5
                            ? pergunta.resposta
                            : null;
                    restauradas.push({
                        id: pergunta.id,
                        missaoId: missao.id,
                        texto: pergunta.texto,
                        alternativas: [...pergunta.alternativas],
                        correta: pergunta.correta,
                        concluida,
                        resposta
                    });
                }

                oficiais.push({ id: missao.id, nome: missao.nome });
            }

            restauradas.sort(
                (a, b) =>
                    antigas.findIndex(pergunta => pergunta.id === a.id) -
                    antigas.findIndex(pergunta => pergunta.id === b.id)
            );

            return {
                perguntas: restauradas,
                personalizadas,
                missoesCampanha: oficiais
            };
        }

        return { perguntas, personalizadas };
    } catch {
        return inicial;
    }
}
