import { useState } from "react";

import { Pressable, ScrollView, StyleSheet, View } from "react-native";

import {
    Barra,
    Botao,
    Tela,
    Tema,
    Texto,
    useEscala,
    useEstilos
} from "../componentes/Interface";
import { cores } from "../estilos/cores";
import { indicadorRolagem } from "../estilos/escala";
import { EstadoJogo, listarMissoes } from "../logica/jogo";

type Propriedades = {
    estado: EstadoJogo;
    tema: Tema;
    abrir: (id: number) => void;
    abrirPessoal: (id: number) => void;
    personalizadas: () => void;
    erro?: boolean;
};

type PropriedadesListaMissoes = {
    itens: ReturnType<typeof listarMissoes>;
    tema: Tema;
    inicial: boolean;
    abrir: (id: number) => void;
    abrirPessoal: (id: number) => void;
};

export function Inicio(props: Propriedades) {
    return (
        <Tela erro={props.erro}>
            <ConteudoInicio {...props} />
        </Tela>
    );
}

function ConteudoInicio({
    estado,
    tema,
    abrir,
    abrirPessoal,
    personalizadas,
    erro = false
}: Propriedades) {
    const estilos = useEstilos(modelos);
    const itens = listarMissoes(estado);
    const concluidas = itens.filter(item => item.concluida).length;
    const inicial = concluidas === 0;
    const progresso = itens.length > 0 ? concluidas / itens.length : 0;

    return (
        <View style={estilos.conteudo}>
            <Texto
                tamanho={inicial ? 29 : 28}
                display={inicial}
                negrito={!inicial}
                style={[estilos.titulo, inicial && estilos.tituloInicial]}
            >
                SUAS MISSÕES
            </Texto>
            <Texto
                tamanho={inicial ? 23 : 21}
                cor={cores.cinza}
                style={[estilos.contador, inicial && estilos.contadorInicial]}
            >{`${concluidas}/${itens.length} Concluídas`}</Texto>
            <Barra
                progresso={progresso}
                tema={tema}
                raio={inicial ? 0.72 : 4}
                style={[estilos.barra, inicial && estilos.barraInicial]}
            />
            <ListaMissoes
                itens={itens}
                tema={tema}
                inicial={inicial}
                abrir={abrir}
                abrirPessoal={abrirPessoal}
            />
            <Botao
                texto="MISSÕES PERSONALIZADAS"
                tamanho={20}
                tema={tema}
                cor={cores.neutro}
                raio={4}
                acao={personalizadas}
                style={estilos.gerenciar}
            />
        </View>
    );
}

function ListaMissoes({
    itens,
    tema,
    inicial,
    abrir,
    abrirPessoal
}: PropriedadesListaMissoes) {
    const estilos = useEstilos(modelos);
    const escala = useEscala();
    const [deslocamento, setDeslocamento] = useState(0);
    let alturaConteudo = 0;

    if (itens.length > 0) {
        let alturaUltimoCartao = 90;

        if (inicial && itens.length === 1) {
            alturaUltimoCartao = 92;
        }

        alturaConteudo = (itens.length - 1) * 108 + alturaUltimoCartao;
    }

    const barra = indicadorRolagem(459, alturaConteudo, deslocamento);

    return (
        <View style={estilos.lista}>
            <ScrollView
                accessibilityLabel="Lista de missões"
                style={estilos.rolagem}
                contentContainerStyle={estilos.itens}
                showsVerticalScrollIndicator={false}
                showsHorizontalScrollIndicator={false}
                scrollEnabled={barra.mostrar}
                onScroll={evento =>
                    setDeslocamento(evento.nativeEvent.contentOffset.y / escala)
                }
                scrollEventThrottle={16}
                nestedScrollEnabled
                bounces={false}
            >
                {itens.map((item, indice) => {
                    const primeiro = inicial && indice === 0;
                    const tipo = item.pessoal ? "pessoal" : "campanha";
                    let status = "Desbloqueado · Jogar";
                    let numero = String(indice + 1).padStart(2, "0");

                    if (item.concluida) {
                        status = "Concluída · Jogar Novamente";
                        numero = "✓";
                    }

                    function jogar() {
                        if (item.pessoal) {
                            abrirPessoal(item.id);
                        } else {
                            abrir(item.id);
                        }
                    }

                    return (
                        <View
                            key={`${tipo}-${item.id}`}
                            style={[
                                estilos.espacoMissao,
                                primeiro && estilos.espacoPrimeira,
                                indice === itens.length - 1 && estilos.ultima
                            ]}
                        >
                            <Pressable
                                accessibilityRole="button"
                                accessibilityLabel={`${item.nome}: ${status}`}
                                onPress={jogar}
                                style={[
                                    estilos.missao,
                                    inicial && estilos.missaoInicial,
                                    primeiro && estilos.primeira
                                ]}
                            >
                                <View
                                    style={[
                                        estilos.numero,
                                        {
                                            backgroundColor: item.concluida
                                                ? cores.verde
                                                : tema.cor
                                        }
                                    ]}
                                >
                                    <Texto
                                        tamanho={30}
                                        negrito
                                        alinhar="center"
                                        cor={
                                            item.concluida
                                                ? cores.branco
                                                : tema.texto
                                        }
                                        style={estilos.textoNumero}
                                    >
                                        {numero}
                                    </Texto>
                                </View>
                                <View style={estilos.detalhes}>
                                    <Texto
                                        tamanho={25}
                                        negrito
                                        style={estilos.nome}
                                    >
                                        {item.nome}
                                    </Texto>
                                    <Texto
                                        tamanho={19}
                                        cor={cores.cinza}
                                        style={estilos.status}
                                    >
                                        {status}
                                    </Texto>
                                </View>
                            </Pressable>
                        </View>
                    );
                })}
            </ScrollView>
            {barra.mostrar && (
                <View
                    pointerEvents="none"
                    testID="trilho-missoes"
                    style={estilos.trilho}
                >
                    <View
                        testID="indicador-missoes"
                        style={[
                            estilos.indicador,
                            {
                                height: barra.altura * escala,
                                marginTop: barra.posicao * escala
                            }
                        ]}
                    />
                </View>
            )}
        </View>
    );
}

const modelos = StyleSheet.create({
    conteudo: {
        flex: 1,
        marginTop: 7,
        paddingHorizontal: 21
    },
    titulo: {
        height: 33
    },
    tituloInicial: {
        height: 39
    },
    contador: {
        height: 25,
        marginTop: 11
    },
    contadorInicial: {
        height: 34,
        marginTop: 3
    },
    barra: {
        marginTop: 13
    },
    barraInicial: {
        marginTop: 6
    },
    lista: {
        height: 459,
        flexShrink: 0,
        flexDirection: "row",
        marginTop: 11,
        marginLeft: -1,
        marginRight: -10
    },
    rolagem: {
        width: 344,
        flexGrow: 0,
        flexShrink: 0
    },
    itens: {
        width: 344,
        alignItems: "center"
    },
    espacoMissao: {
        width: 344,
        height: 90,
        flexShrink: 0,
        marginBottom: 18,
        alignItems: "center"
    },
    espacoPrimeira: {
        height: 92,
        marginBottom: 16
    },
    ultima: {
        marginBottom: 0
    },
    missao: {
        width: 342,
        height: 90,
        flexDirection: "row",
        paddingLeft: 13,
        paddingTop: 15,
        backgroundColor: cores.cartao,
        borderRadius: 6,
        overflow: "hidden"
    },
    missaoInicial: {
        borderRadius: 7.2
    },
    primeira: {
        width: 344,
        height: 92,
        paddingLeft: 14
    },
    numero: {
        width: 55,
        height: 55,
        marginTop: 1,
        borderRadius: 5
    },
    textoNumero: {
        height: 55
    },
    detalhes: {
        width: 246,
        marginLeft: 14
    },
    nome: {
        height: 30
    },
    status: {
        height: 26,
        marginTop: 2
    },
    trilho: {
        width: 4,
        height: 459,
        marginLeft: 5,
        borderRadius: 2,
        backgroundColor: cores.cartao
    },
    indicador: {
        width: 4,
        borderRadius: 2,
        backgroundColor: "#96969E"
    },
    gerenciar: {
        marginTop: 14
    }
});
