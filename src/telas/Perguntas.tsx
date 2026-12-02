import { Pressable, StyleSheet, View } from "react-native";

import {
    Barra,
    Botao,
    Tela,
    Tema,
    Texto,
    useEstilos
} from "../componentes/Interface";
import { Pergunta, letras } from "../dados/perguntas";
import { cores } from "../estilos/cores";

type PropriedadesPerguntas = {
    pergunta: Pergunta;
    numero: number;
    total: number;
    missao: number;
    tema: Tema;
    selecionada: number | null;
    escolher: (indice: number) => void;
    confirmar: () => void;
    pessoal?: boolean;
};

export function Perguntas(props: PropriedadesPerguntas) {
    return (
        <Tela>
            <ConteudoPerguntas {...props} />
        </Tela>
    );
}

function ConteudoPerguntas({
    pergunta,
    numero,
    total,
    missao,
    tema,
    selecionada,
    escolher,
    confirmar,
    pessoal = false
}: PropriedadesPerguntas) {
    const estilos = useEstilos(modelos);
    let titulo = `MISSÃO ${missao} · QUESTÃO ${numero} DE ${total}`;

    if (pessoal) {
        titulo = `QUESTÃO ${numero} DE ${total} · PERSONALIZADA`;
    }

    function mostrarAlternativa(texto: string, indice: number) {
        const marcada = selecionada === indice;
        let rotulo = `${letras[indice]}: ${texto}`;

        if (marcada) {
            rotulo += ", selecionada";
        }

        return (
            <View key={indice} style={estilos.espacoAlternativa}>
                <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={rotulo}
                    onPress={() => escolher(indice)}
                    style={[estilos.alternativa, marcada && estilos.marcada]}
                >
                    <View
                        style={[
                            estilos.linhaAlternativa,
                            marcada && estilos.recuo
                        ]}
                    >
                        <View
                            style={[
                                estilos.letra,
                                {
                                    backgroundColor: marcada
                                        ? tema.cor
                                        : cores.neutro
                                }
                            ]}
                        >
                            <Texto
                                tamanho={25.04}
                                negrito
                                alinhar="center"
                                cor={marcada ? tema.texto : cores.branco}
                                style={estilos.textoLetra}
                            >
                                {letras[indice]}
                            </Texto>
                        </View>
                        <Texto
                            tamanho={29.22}
                            negrito
                            cor={cores.preto}
                            linhas={2}
                            style={estilos.textoAlternativa}
                        >
                            {texto}
                        </Texto>
                    </View>
                    {marcada && (
                        <View
                            pointerEvents="none"
                            style={[
                                StyleSheet.absoluteFillObject,
                                estilos.borda,
                                { borderColor: tema.cor }
                            ]}
                        />
                    )}
                </Pressable>
            </View>
        );
    }

    return (
        <View style={estilos.conteudo}>
            <Texto
                tamanho={20.88}
                cor={cores.cinza}
                negrito
                style={estilos.titulo}
            >
                {titulo}
            </Texto>
            <Barra
                progresso={numero / total}
                tema={tema}
                raio={0.63}
                style={estilos.barra}
            />
            <Texto
                tamanho={39.65}
                display
                negrito
                alinhar="center"
                linhas={3}
                style={estilos.pergunta}
            >
                {pergunta.texto.toUpperCase()}
            </Texto>
            <View style={estilos.alternativas}>
                {pergunta.alternativas.map(mostrarAlternativa)}
            </View>
            <Botao
                texto="CONFIRMAR"
                tema={tema}
                acao={confirmar}
                desativado={selecionada === null}
                raio={4.14}
                tamanho={20.88}
                style={estilos.confirmar}
            />
        </View>
    );
}

const modelos = StyleSheet.create({
    conteudo: {
        flex: 1,
        paddingHorizontal: 21
    },
    titulo: {
        height: 31
    },
    barra: {
        height: 8,
        marginTop: 7
    },
    pergunta: {
        height: 102,
        marginTop: 22
    },
    alternativas: {
        width: 343,
        marginTop: 23,
        gap: 15
    },
    espacoAlternativa: {
        height: 58,
        flexShrink: 0
    },
    alternativa: {
        height: 58,
        width: 343,
        backgroundColor: cores.branco,
        borderRadius: 4.68,
        overflow: "hidden"
    },
    marcada: {
        height: 60,
        width: 344,
        marginTop: -1,
        marginLeft: -1,
        borderRadius: 4.8
    },
    linhaAlternativa: {
        flexDirection: "row",
        height: 58,
        flexShrink: 0
    },
    recuo: {
        marginTop: 1,
        marginLeft: 1
    },
    letra: {
        width: 47,
        height: 58,
        borderRadius: 3.79,
        overflow: "hidden"
    },
    textoLetra: {
        height: 58
    },
    textoAlternativa: {
        width: 254,
        height: 58,
        marginLeft: 15
    },
    borda: {
        borderWidth: 1.6,
        borderRadius: 4.8
    },
    confirmar: {
        height: 52,
        marginTop: 39
    }
});
