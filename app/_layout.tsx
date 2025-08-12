import {
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_700Bold,
    useFonts,
} from "@expo-google-fonts/poppins";
import {OpenSans_500Medium} from '@expo-google-fonts/open-sans';
import {Stack} from "expo-router";
import {PaperProvider} from "react-native-paper";
import {SafeAreaProvider} from "react-native-safe-area-context";

export default function RootLayout({children}: { children: React.ReactNode }) {
    const [loaded] = useFonts({
        Poppins_500Medium,
        Poppins_600SemiBold,
        Poppins_700Bold,
        OpenSans_500Medium
    });

    if (!loaded) {
        return null;
    }

    return (
        <PaperProvider>
            <SafeAreaProvider>
                <Stack initialRouteName="login" screenOptions={{headerTitle: "Nepathya School Management App"}}>
                    {/*<Stack.Screen*/}
                    {/*    name="onboarding"*/}
                    {/*    options={{*/}
                    {/*        headerShown: false,*/}
                    {/*        animation: "slide_from_right",*/}
                    {/*    }}*/}
                    {/*/>*/}
                    <Stack.Screen
                        name="login"
                        options={{
                            headerShown: false,
                            animation: "slide_from_bottom",
                        }}
                    />
                    {children}
                </Stack>
            </SafeAreaProvider>
        </PaperProvider>
    );
}
