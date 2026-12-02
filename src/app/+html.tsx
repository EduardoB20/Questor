import type { PropsWithChildren } from "react";

import { ScrollViewStyleReset } from "expo-router/html";

const estilosWeb = `
    html,
    body,
    #root {
        height: 100%;
        width: 100%;
        margin: 0;
        overflow: hidden;
        background: #303032;
    }

    body {
        overscroll-behavior: none;
    }

    input[data-testid="questor-campo"],
    textarea[data-testid="questor-campo"] {
        outline: none !important;
        box-shadow: none !important;
    }
`;

export default function Root({ children }: PropsWithChildren) {
    return (
        <html lang="pt-BR">
            <head>
                <meta charSet="utf-8" />
                <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
                <meta
                    name="viewport"
                    content="width=device-width, initial-scale=1"
                />
                <ScrollViewStyleReset />
                <style>{estilosWeb}</style>
            </head>
            <body>{children}</body>
        </html>
    );
}
