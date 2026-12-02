import Svg, { Path } from "react-native-svg";

import { cores } from "../estilos/cores";

const logoPath = [
    "M6 0 L23 0 L29 6 L29 26 L23 32 L6 32 L0 26 L0 6 Z M8 7 L7 9 ",
    "L7 23 L9 25 L20 25 L22 23 L22 9 L20 7 Z M36 0 L43 0 L43 23 ",
    "L46 25 L53 25 L56 23 L56 0 L63 0 L63 26 L57 32 L42 32 L36 26",
    " Z M67 0 L92 0 L88 7 L74 7 L74 12 L88 12 L88 19 L74 19 L74 ",
    "25 L92 25 L92 32 L67 32 Z M102 0 L122 0 L118 7 L105 7 L103 9",
    " L103 12 L116 12 L122 18 L122 26 L116 32 L96 32 L100 25 L113",
    " 25 L115 23 L115 19 L102 19 L96 13 L96 6 Z M126 0 L153 0 ",
    "L149 7 L143 7 L143 32 L136 32 L136 7 L126 7 Z M163 0 L180 0 ",
    "L186 6 L186 26 L180 32 L163 32 L157 26 L157 6 Z M165 7 L164 ",
    "9 L164 23 L166 25 L177 25 L179 23 L179 9 L177 7 Z M190 0 ",
    "L212 0 L218 6 L218 16 L212 22 L219 32 L210 32 L203 22 L197 ",
    "22 L197 32 L190 32 Z M197 7 L197 15 L208 15 L211 12 L211 9 ",
    "L209 7 Z"
].join("");

const detalheLogo = "M16 19 L32 34 L23 34 L11 22 Z";

export function Logo() {
    return (
        <Svg width="100%" height="100%" viewBox="0 0 219 34">
            <Path d={logoPath} fill={cores.branco} fillRule="evenodd" />
            <Path d={detalheLogo} fill={cores.branco} />
        </Svg>
    );
}
