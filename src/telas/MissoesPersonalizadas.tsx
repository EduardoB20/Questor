import { useState } from "react";

import { Pressable, StyleSheet, View } from "react-native";

import { Botao, Tela, Tema, Texto, useEstilos } from "../componentes/Interface";
import { MissaoPersonalizada } from "../dados/perguntas";
import { cores } from "../estilos/cores";
import { paginaDeMissoes } from "../estilos/escala";

type MissaoDaLista = MissaoPersonalizada & {
    pessoal?: boolean;
};

type PropriedadesMissoesPersonalizadas = {
    itens: MissaoDaLista[];
    tema: Tema;
    concluir: (id: number, pessoal: boolean) => void;
    editar: (id: number, pessoal: boolean) => void;
    excluir: (id: number, pessoal: boolean) => void;
    cadastrar: () => void;
    voltar: () => void;
    jogar: (id: number, pessoal: boolean) => void;
};

export function MissoesPersonalizadas(
    props: PropriedadesMissoesPersonalizadas
) {
    return (
        <Tela>
            <ConteudoMissoesPersonalizadas {...props} />
        </Tela>
    );
}

function ConteudoMissoesPersonalizadas({
    itens,
    tema,
    concluir,
    editar,
    excluir,
    cadastrar,
    voltar,
    jogar
}: PropriedadesMissoesPersonalizadas) {
    const estilos = useEstilos(modelos);
    const [pagina, setPagina] = useState(0);
    const { atual, totalPaginas, inicio, fim } = paginaDeMissoes(
        itens.length,
        pagina,
        4
    );

    function mostrarMissao(item: MissaoDaLista) {
        const pessoal = item.pessoal !== false;
        const quantidade = item.perguntas.length;
        let status = "Concluída · Jogar Novamente";
        let acaoConclusao = "Desmarcar";
        let acaoJogar = "Jogar Novamente";

        if (!item.concluida) {
            const descricao = quantidade === 1 ? "pergunta" : "perguntas";
            status = `Pendente · ${quantidade} ${descricao}`;
            acaoConclusao = "Concluir";
            acaoJogar = "Jogar";
        }

        return (
            <View
                key={`${pessoal ? "pessoal" : "oficial"}-${item.id}`}
                style={estilos.missao}
            >
                <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`${acaoConclusao} ${item.nome}`}
                    onPress={() => concluir(item.id, pessoal)}
                    style={estilos.concluir}
                >
                    <View
                        style={[
                            estilos.quadrado,
                            {
                                backgroundColor: item.concluida
                                    ? cores.verde
                                    : cores.neutro
                            }
                        ]}
                    >
                        {item.concluida && (
                            <Texto
                                tamanho={25}
                                negrito
                                alinhar="center"
                                style={estilos.marcacao}
                            >
                                ✓
                            </Texto>
                        )}
                    </View>
                </Pressable>
                <View style={estilos.detalhes}>
                    <Pressable
                        accessibilityRole="button"
                        accessibilityLabel={`${acaoJogar} ${item.nome}`}
                        onPress={() => jogar(item.id, pessoal)}
                        style={estilos.jogar}
                    >
                        <Texto tamanho={22} negrito style={estilos.nome}>
                            {item.nome}
                        </Texto>
                        <Texto
                            tamanho={18}
                            cor={cores.cinza}
                            style={estilos.status}
                        >
                            {status}
                        </Texto>
                    </Pressable>
                    <View style={estilos.acoes}>
                        <Pressable
                            accessibilityRole="button"
                            accessibilityLabel={`Editar ${item.nome}`}
                            onPress={() => editar(item.id, pessoal)}
                            style={estilos.editar}
                        >
                            <Texto
                                tamanho={16}
                                cor="#9CAEFF"
                                negrito
                                style={estilos.textoEditar}
                            >
                                Editar
                            </Texto>
                        </Pressable>
                        <Pressable
                            accessibilityRole="button"
                            accessibilityLabel={`Excluir ${item.nome}`}
                            onPress={() => excluir(item.id, pessoal)}
                            style={estilos.excluir}
                        >
                            <Texto
                                tamanho={16}
                                cor="#F29AA4"
                                negrito
                                style={estilos.textoExcluir}
                            >
                                Excluir
                            </Texto>
                        </Pressable>
                    </View>
                </View>
            </View>
        );
    }

    return (
        <View style={estilos.conteudo}>
            <Texto tamanho={22} negrito style={estilos.titulo}>
                MISSÕES PERSONALIZADAS
            </Texto>
            <View style={estilos.lista}>
                {itens.length === 0 && (
                    <Texto
                        tamanho={20}
                        cor={cores.cinza}
                        alinhar="center"
                        linhas={3}
                        style={estilos.vazio}
                    >
                        Nao cadastrou nenhuma missão ainda. Cria tua primeira
                        missão!
                    </Texto>
                )}
                {itens.slice(inicio, fim).map(mostrarMissao)}
            </View>
            <View style={estilos.paginacao}>
                {totalPaginas > 1 && (
                    <>
                        <Botao
                            texto="‹"
                            tamanho={24}
                            tema={tema}
                            cor={cores.cartao}
                            desativado={atual === 0}
                            acao={() => setPagina(atual - 1)}
                            style={estilos.seta}
                        />
                        <Texto
                            tamanho={18}
                            alinhar="center"
                            cor={cores.cinza}
                            style={estilos.pagina}
                        >
                            {`${atual + 1} / ${totalPaginas}`}
                        </Texto>
                        <Botao
                            texto="›"
                            tamanho={24}
                            tema={tema}
                            cor={cores.cartao}
                            desativado={atual === totalPaginas - 1}
                            acao={() => setPagina(atual + 1)}
                            style={estilos.seta}
                        />
                    </>
                )}
            </View>
            <Botao
                texto="+ NOVA MISSÃO"
                tema={tema}
                acao={cadastrar}
                style={estilos.botao}
            />
            <Botao
                texto="VOLTAR À CAMPANHA"
                tema={tema}
                cor={cores.cartao}
                acao={voltar}
                style={estilos.botao}
            />
        </View>
    );
}

const modelos = StyleSheet.create({
    conteudo: {
        flex: 1,
        marginTop: 4,
        paddingHorizontal: 21
    },
    titulo: {
        height: 26
    },
    lista: {
        height: 406,
        marginTop: 13,
        gap: 6
    },
    vazio: {
        height: 70,
        marginTop: 94
    },
    missao: {
        height: 97,
        flexShrink: 0,
        flexDirection: "row",
        paddingTop: 11,
        paddingLeft: 4,
        backgroundColor: cores.cartao,
        borderRadius: 6,
        overflow: "hidden"
    },
    concluir: {
        width: 56,
        height: 56
    },
    quadrado: {
        width: 38,
        height: 38,
        marginTop: 9,
        marginLeft: 9,
        borderRadius: 5
    },
    marcacao: {
        height: 30,
        marginTop: 3
    },
    detalhes: {
        width: 268,
        marginLeft: 2,
        marginTop: -6
    },
    jogar: {
        height: 60,
        paddingTop: 6
    },
    nome: {
        height: 26
    },
    status: {
        height: 21,
        marginTop: 3
    },
    acoes: {
        flexDirection: "row",
        marginTop: -2,
        marginLeft: -7,
        gap: 8
    },
    editar: {
        width: 97,
        height: 34,
        paddingTop: 4,
        paddingLeft: 7
    },
    excluir: {
        width: 130,
        height: 34,
        paddingTop: 4,
        paddingLeft: 8
    },
    textoEditar: {
        height: 19,
        width: 90
    },
    textoExcluir: {
        height: 19,
        width: 130
    },
    paginacao: {
        height: 40,
        marginTop: 14,
        flexDirection: "row",
        alignItems: "center",
        gap: 8
    },
    seta: {
        width: 96,
        height: 40
    },
    pagina: {
        width: 134,
        height: 40
    },
    botao: {
        marginTop: 14
    }
});
