import { StyleSheet, View } from "react-native";

import { Botao, Tela, Tema, Texto, useEstilos } from "../componentes/Interface";
import { cores } from "../estilos/cores";

type PropriedadesResultado = {
    acertos: number;
    total: number;
    tema: Tema;
    voltar: () => void;
    repetir: () => void;
    final?: boolean;
    totalMissoes?: number;
};

export function Resultado(props: PropriedadesResultado) {
    return (
        <Tela>
            <ConteudoResultado {...props} />
        </Tela>
    );
}

function ConteudoResultado({
    acertos,
    total,
    tema,
    voltar,
    repetir,
    final = false,
    totalMissoes = 4
}: PropriedadesResultado) {
    const estilos = useEstilos(modelos);

    return (
        <View style={[estilos.conteudo, final && estilos.conteudoFinal]}>
            {final ? (
                <>
                    <Texto
                        tamanho={28}
                        negrito
                        alinhar="center"
                        style={estilos.tituloFinal}
                    >
                        CAMPANHA CONCLUÍDA
                    </Texto>
                    <View style={estilos.painelFinal}>
                        <Texto
                            tamanho={72}
                            cor={tema.cor}
                            negrito
                            alinhar="center"
                            style={estilos.numeroFinal}
                        >{`${totalMissoes}/${totalMissoes}`}</Texto>
                        <Texto
                            tamanho={26}
                            negrito
                            alinhar="center"
                            style={estilos.legendaFinal}
                        >
                            Missões concluídas
                        </Texto>
                        <Texto
                            tamanho={22}
                            negrito
                            alinhar="center"
                            cor={cores.cinza}
                            style={estilos.acertosFinal}
                        >{`${acertos} de ${total} acertos`}</Texto>
                    </View>
                    <Texto
                        tamanho={23}
                        negrito
                        alinhar="center"
                        linhas={2}
                        style={estilos.parabens}
                    >
                        Parabéns! Você concluiu todos os desafios.
                    </Texto>
                </>
            ) : (
                <>
                    <Texto
                        tamanho={26}
                        negrito
                        alinhar="center"
                        style={estilos.titulo}
                    >
                        MISSÃO CONCLUÍDA
                    </Texto>
                    <View style={estilos.painel}>
                        <Texto
                            tamanho={74.56}
                            cor={tema.cor}
                            negrito
                            alinhar="center"
                            style={estilos.numero}
                        >{`${acertos}/${total}`}</Texto>
                        <Texto
                            tamanho={28}
                            negrito
                            alinhar="center"
                            style={estilos.legenda}
                        >
                            Acertos
                        </Texto>
                    </View>
                    <Texto
                        tamanho={20}
                        negrito
                        alinhar="center"
                        cor="#D5D5D9"
                        linhas={2}
                        style={estilos.mensagem}
                    >
                        Jogue novamente ou escolha outra missão
                    </Texto>
                </>
            )}
            <View style={estilos.botoes}>
                <Botao texto="JOGAR NOVAMENTE" tema={tema} acao={repetir} />
                <Botao
                    texto="VOLTAR ÀS MISSÕES"
                    tema={tema}
                    acao={voltar}
                    cor={cores.cartao}
                    tamanho={final ? 20 : 19.62}
                    raio={final ? 5 : 4.09}
                />
            </View>
        </View>
    );
}

const modelos = StyleSheet.create({
    conteudo: {
        flex: 1,
        marginTop: 15,
        paddingHorizontal: 31,
        paddingBottom: 36
    },
    conteudoFinal: {
        marginTop: 29,
        paddingHorizontal: 21,
        paddingBottom: 28
    },
    titulo: {
        height: 69
    },
    painel: {
        height: 224,
        marginTop: 5,
        paddingTop: 29,
        backgroundColor: cores.cartao,
        borderRadius: 20.01
    },
    numero: {
        height: 111
    },
    legenda: {
        height: 44,
        marginTop: -5
    },
    mensagem: {
        height: 71,
        marginTop: 5
    },
    tituloFinal: {
        height: 33
    },
    painelFinal: {
        height: 264,
        marginTop: 33,
        paddingTop: 35,
        backgroundColor: cores.cartao,
        borderRadius: 12
    },
    numeroFinal: {
        height: 86
    },
    legendaFinal: {
        height: 31,
        marginTop: 16
    },
    acertosFinal: {
        height: 26,
        marginTop: 21
    },
    parabens: {
        height: 52,
        marginTop: 40,
        marginHorizontal: 11
    },
    botoes: {
        marginTop: "auto",
        gap: 14
    }
});
