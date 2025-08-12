import {Stack, router} from "expo-router";
import {Pressable, View} from "react-native";

const  StackLayout=()=> {
    return (
        <Stack
            screenOptions={{
                headerBackground() {
                    return (
                        <View
                            style={{
                                flex: 1,
                                // backgroundColor: "#d2f4f9",
                            }}
                        />
                    );
                },
                headerTitleStyle: {
                    fontWeight: "normal",
                    fontSize: 25,
                    fontFamily: "sans-serif",
                },
                headerRight: () => (
                    <View style={{flexDirection: "row", gap: 20}}>
                        <Pressable
                            onPress={() => {
                                router.push("/dashboard");
                            }}
                        >
                        </Pressable>
                    </View>
                ),
            }}
        >
            <Stack.Screen name="index" options={{title: "Dashboard",headerShown: false}}/>
        </Stack>
    );
}

export default StackLayout;
