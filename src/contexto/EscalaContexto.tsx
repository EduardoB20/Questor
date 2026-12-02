import { createContext, useContext } from "react";

import type { TextStyle, ViewStyle } from "react-native";

export const Escala = createContext(1);

const medidas = [
    "width",
    "height",
    "minWidth",
    "minHeight",
    "maxWidth",
    "maxHeight",
    "margin",
    "marginTop",
    "marginBottom",
    "marginLeft",
    "marginRight",
    "marginHorizontal",
    "marginVertical",
    "padding",
    "paddingTop",
    "paddingBottom",
    "paddingLeft",
    "paddingRight",
    "paddingHorizontal",
    "paddingVertical",
    "gap",
    "rowGap",
    "columnGap",
    "borderWidth",
    "borderRadius",
    "fontSize",
    "lineHeight"
];

export function useEscala() {
    return useContext(Escala);
}

export function ajustarEstilos<T extends Record<string, ViewStyle | TextStyle>>(
    modelos: T,
    escala: number
): T {
    const estilos = { ...modelos };

    for (const nome in modelos) {
        const estilo = { ...modelos[nome] };
        const valores = estilo as Record<string, unknown>;

        for (const propriedade of medidas) {
            const valor = valores[propriedade];

            if (typeof valor === "number") {
                valores[propriedade] = valor * escala;
            }
        }

        estilos[nome] = estilo;
    }

    return estilos;
}

export function useEstilos<T extends Record<string, ViewStyle | TextStyle>>(
    modelos: T
): T {
    return ajustarEstilos(modelos, useEscala());
}
