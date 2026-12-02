import { useFonts } from "expo-font";
import { Stack } from "expo-router";

import { BebasNeue_400Regular } from "@expo-google-fonts/bebas-neue";
import { Inter_400Regular, Inter_700Bold } from "@expo-google-fonts/inter";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { QuestioProvider } from "../contexto/QuestioContexto";

export default function Layout() {
    const [fontesCarregadas, erroFontes] = useFonts({
        BebasNeue_400Regular,
        Inter_400Regular,
        Inter_700Bold
    });

    if (!fontesCarregadas && !erroFontes) {
        return null;
    }

    return (
        <SafeAreaProvider>
            <QuestioProvider>
                <Stack
                    screenOptions={{
                        headerShown: false,
                        contentStyle: { backgroundColor: "#303032" },
                        animation: "fade"
                    }}
                />
            </QuestioProvider>
        </SafeAreaProvider>
    );
}
