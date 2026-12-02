import { ReactNode, useState } from "react";

import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    StyleProp,
    StyleSheet,
    Text,
    TextInput,
    useWindowDimensions,
    View,
    ViewStyle
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import {
    ajustarEstilos,
    Escala,
    useEscala,
    useEstilos
} from "../contexto/EscalaContexto";
import { cores, temaPadrao } from "../estilos/cores";
import { calcularEscala } from "../estilos/escala";
import { Logo } from "./Logo";

export type Tema = typeof temaPadrao;

type PropriedadesTela = {
    children: ReactNode;
    altura?: number;
    erro?: boolean;
};

type PropriedadesTexto = {
    children: ReactNode;
    tamanho?: number;
    cor?: string;
    negrito?: boolean;
    display?: boolean;
    alinhar?: "left" | "center" | "right";
    linhas?: number;
    style?: StyleProp<ViewStyle>;
};

type PropriedadesBotao = {
    texto: string;
    acao: () => void;
    tema: Tema;
    cor?: string;
    corTexto?: string;
    tamanho?: number;
    borda?: string;
    espessura?: number;
    desativado?: boolean;
    raio?: number;
    style?: StyleProp<ViewStyle>;
};

type PropriedadesBarra = {
    progresso: number;
    tema: Tema;
    raio?: number;
    style?: StyleProp<ViewStyle>;
};

type PropriedadesCampo = {
    valor: string;
    alterar: (valor: string) => void;
    placeholder: string;
    tema: Tema;
    letra?: string;
    borda?: string;
    espessura?: number;
    aoFocar?: () => void;
    aoDesfocar?: () => void;
    style?: StyleProp<ViewStyle>;
};

export { useEscala, useEstilos };

export function Tela({
    children,
    altura = 788,
    erro = false
}: PropriedadesTela) {
    const { width, height } = useWindowDimensions();
    const [area, setArea] = useState({ width, height });
    const escala = calcularEscala(area.width, area.height, altura);
    const estilos = ajustarEstilos(modelos, escala);

    function ajustarArea(largura: number, altura: number) {
        if (!(largura > 0 && altura > 0)) {
            return;
        }

        setArea(anterior => {
            if (anterior.width === largura && anterior.height === altura) {
                return anterior;
            }

            return { width: largura, height: altura };
        });
    }

    return (
        <SafeAreaView edges={["bottom", "left", "right"]} style={estilos.fundo}>
            <KeyboardAvoidingView
                style={estilos.fundo}
                behavior={Platform.OS === "ios" ? "padding" : undefined}
            >
                <View
                    style={estilos.centralizar}
                    onLayout={evento => {
                        const medidas = evento.nativeEvent.layout;
                        ajustarArea(medidas.width, medidas.height);
                    }}
                >
                    <View
                        style={[
                            estilos.moldura,
                            { width: 384 * escala, height: altura * escala }
                        ]}
                    >
                        <Escala.Provider value={escala}>
                            <View
                                style={[
                                    estilos.tela,
                                    { height: altura * escala }
                                ]}
                            >
                                <View style={estilos.cabecalho}>
                                    <View
                                        style={estilos.logo}
                                        accessibilityLabel="Questor"
                                    >
                                        <Logo />
                                    </View>
                                    {erro && (
                                        <Texto
                                            tamanho={11}
                                            cor={cores.erroTexto}
                                            style={estilos.erro}
                                        >
                                            Não foi possível salvar o progresso.
                                        </Texto>
                                    )}
                                </View>
                                {children}
                            </View>
                        </Escala.Provider>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

export function Texto({
    children,
    tamanho = 20,
    cor = cores.branco,
    negrito = false,
    display = false,
    alinhar = "left",
    linhas = 1,
    style
}: PropriedadesTexto) {
    const escala = useEscala();
    const estilos = useEstilos(modelos);

    return (
        <View style={[estilos.texto, style]} pointerEvents="none">
            <Text
                numberOfLines={linhas}
                adjustsFontSizeToFit
                minimumFontScale={0.55}
                maxFontSizeMultiplier={1.2}
                style={{
                    fontFamily: fonte(negrito, display),
                    fontSize: tamanho * escala,
                    color: cor,
                    textAlign: alinhar,
                    lineHeight: tamanho * 1.12 * escala,
                    includeFontPadding: false
                }}
            >
                {children}
            </Text>
        </View>
    );
}

export function Botao({
    texto,
    acao,
    tema,
    cor,
    corTexto,
    tamanho = 20,
    borda,
    espessura = 1.5,
    desativado = false,
    raio = 5,
    style
}: PropriedadesBotao) {
    const escala = useEscala();
    const estilos = useEstilos(modelos);
    const corFundo = cor ?? (desativado ? cores.neutro : tema.cor);
    const corDoTexto =
        corTexto ?? (cor || desativado ? cores.branco : tema.texto);

    return (
        <Pressable
            accessibilityRole="button"
            accessibilityState={{ disabled: desativado }}
            accessibilityLabel={texto}
            disabled={desativado}
            onPress={acao}
            style={({ pressed }) => [
                estilos.botao,
                {
                    backgroundColor: corFundo,
                    borderRadius: raio * escala,
                    borderColor: borda,
                    borderWidth: borda ? espessura * escala : 0,
                    opacity: pressed && !desativado ? 0.8 : 1
                },
                style
            ]}
        >
            <Text
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.7}
                style={[
                    estilos.textoBotao,
                    { fontSize: tamanho * escala, color: corDoTexto }
                ]}
            >
                {texto}
            </Text>
        </Pressable>
    );
}

export function Barra({ progresso, tema, raio = 4, style }: PropriedadesBarra) {
    const escala = useEscala();
    const estilos = useEstilos(modelos);

    return (
        <View style={[estilos.barra, { borderRadius: raio * escala }, style]}>
            {progresso > 0 && (
                <View
                    style={{
                        width: `${Math.min(1, progresso) * 100}%`,
                        height: "100%",
                        backgroundColor: tema.cor,
                        borderRadius: raio * escala
                    }}
                />
            )}
        </View>
    );
}

export function Campo({
    valor,
    alterar,
    placeholder,
    tema,
    letra,
    borda,
    espessura = 1.5,
    aoFocar,
    aoDesfocar,
    style
}: PropriedadesCampo) {
    const escala = useEscala();
    const estilos = useEstilos(modelos);

    return (
        <View style={[estilos.campo, style]}>
            {letra && (
                <View style={estilos.letraCampo}>
                    <Texto
                        tamanho={17}
                        negrito
                        alinhar="center"
                        style={estilos.preencher}
                    >
                        {letra}
                    </Texto>
                </View>
            )}
            <TextInput
                testID="questor-campo"
                accessibilityLabel={placeholder}
                onFocus={aoFocar}
                onBlur={aoDesfocar}
                underlineColorAndroid="transparent"
                value={valor}
                onChangeText={alterar}
                placeholder={placeholder}
                placeholderTextColor={cores.cinza}
                selectionColor={tema.cor}
                cursorColor={tema.cor}
                autoCorrect={false}
                autoCapitalize="sentences"
                style={[
                    estilos.entrada,
                    {
                        ...(Platform.OS === "web"
                            ? {
                                  outlineWidth: 0,
                                  boxShadow: "none",
                                  caretColor: tema.cor
                              }
                            : {})
                    }
                ]}
            />
            {borda && (
                <View
                    pointerEvents="none"
                    style={[
                        StyleSheet.absoluteFillObject,
                        {
                            borderColor: borda,
                            borderWidth: espessura * escala,
                            borderRadius: 5 * escala
                        }
                    ]}
                />
            )}
        </View>
    );
}

function fonte(negrito: boolean, display: boolean) {
    if (display) {
        return "BebasNeue_400Regular";
    }

    if (negrito) {
        return "Inter_700Bold";
    }

    return "Inter_400Regular";
}

const modelos = StyleSheet.create({
    fundo: {
        flex: 1,
        backgroundColor: cores.fundo
    },
    centralizar: {
        flex: 1,
        minHeight: 0,
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden"
    },
    moldura: {
        flexShrink: 0,
        alignItems: "center",
        justifyContent: "center"
    },
    tela: {
        width: 384,
        flexShrink: 0,
        backgroundColor: cores.fundo
    },
    cabecalho: {
        height: 127,
        flexShrink: 0,
        paddingTop: 75,
        alignItems: "center"
    },
    logo: {
        width: 198,
        height: 30.74,
        flexShrink: 0
    },
    erro: {
        width: 342,
        height: 19,
        marginTop: 6.26
    },
    texto: {
        flexShrink: 0,
        justifyContent: "center"
    },
    botao: {
        height: 51,
        flexShrink: 0,
        alignItems: "center",
        justifyContent: "center"
    },
    textoBotao: {
        fontFamily: "Inter_700Bold",
        textAlign: "center",
        includeFontPadding: false,
        paddingHorizontal: 3
    },
    barra: {
        height: 9,
        flexShrink: 0,
        backgroundColor: cores.cartao,
        overflow: "hidden"
    },
    campo: {
        height: 39,
        flexDirection: "row",
        flexShrink: 0,
        backgroundColor: cores.cartao,
        borderRadius: 5,
        overflow: "hidden"
    },
    letraCampo: {
        width: 39,
        marginRight: 1,
        backgroundColor: cores.neutro,
        borderRadius: 5,
        overflow: "hidden"
    },
    preencher: {
        flex: 1
    },
    entrada: {
        flex: 1,
        minWidth: 0,
        color: cores.branco,
        fontFamily: "Inter_400Regular",
        fontSize: 17,
        paddingHorizontal: 12,
        paddingVertical: 0,
        includeFontPadding: false,
        backgroundColor: "transparent",
        borderWidth: 0
    }
});
