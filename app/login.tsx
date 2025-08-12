import React, {useState} from "react";
import {Dimensions, Platform, StyleSheet, Text, View} from "react-native";
import {KeyboardAwareScrollView} from "react-native-keyboard-aware-scroll-view";
import {Button, TextInput} from "react-native-paper";
import {SafeAreaView} from "react-native-safe-area-context";
import TopImage from "../assets/svg/icons/nepathya-login.svg";
import {useRouter} from "expo-router";

const SCREEN_WIDTH = Dimensions.get("window").width;
const SVG_HEIGHT = SCREEN_WIDTH * (9.8 / 16);

const Login=()=> {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const router = useRouter();

    return (
        <SafeAreaView style={styles.safeArea}>
            <KeyboardAwareScrollView
                contentContainerStyle={styles.scrollContainer}
                keyboardShouldPersistTaps="handled"
                enableOnAndroid={true}
                enableAutomaticScroll={Platform.OS === "ios"}
                extraScrollHeight={Platform.OS === "ios" ? 20 : 80}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.topArea}>
                    <TopImage width={SCREEN_WIDTH} height={SVG_HEIGHT}/>
                </View>

                <View style={styles.loginContainer}>
                    <Text style={styles.title}>Welcome back</Text>

                    <View style={styles.inputGroup}>
                        <Text style={styles.inputLabel}>Email</Text>
                        <TextInput
                            label="Enter Email"
                            value={email}
                            onChangeText={setEmail}
                            mode="outlined"
                            outlineColor="#D0D5DD"
                            activeOutlineColor="#00387A"
                            placeholderTextColor="#98A2B3"
                            style={styles.input}
                            contentStyle={styles.inputContent}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            autoComplete="email"
                            accessibilityLabel="Email input"
                            textContentType="emailAddress"
                        />
                    </View>

                    <View style={[styles.inputGroup, {marginTop: 20}]}>
                        <Text style={styles.inputLabel}>Password</Text>
                        <TextInput
                            label="Enter Password"
                            value={password}
                            onChangeText={setPassword}
                            mode="outlined"
                            outlineColor="#D0D5DD"
                            activeOutlineColor="#00387A"
                            placeholderTextColor="#98A2B3"
                            style={styles.input}
                            contentStyle={styles.inputContent}
                            secureTextEntry
                            textContentType="password"
                            accessibilityLabel="Password input"
                            right={<TextInput.Icon icon="eye"/>}
                        />
                    </View>

                    <Text style={styles.forgotPassword}>Forgot password?</Text>

                    <Button
                        mode="contained"
                        style={styles.button}
                        labelStyle={styles.buttonLabel}
                        onPress={() => {
                            router.replace("/dashboard");
                        }}
                        accessibilityLabel="Log in button"
                    >
                        Log in
                    </Button>
                </View>
            </KeyboardAwareScrollView>
        </SafeAreaView>
    );
}
export default  Login;

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: "#FFFFFF",
    },
    scrollContainer: {
        flexGrow: 1,
        paddingBottom: 40,
    },
    topArea: {
        width: SCREEN_WIDTH,
        height: SVG_HEIGHT,
        marginBottom: 24,
    },
    loginContainer: {
        marginHorizontal: 16,
    },
    title: {
        fontFamily: "Poppins_600SemiBold",
        fontWeight: "600",
        fontSize: 24,
        lineHeight: 36,
        color: "#1D2939",
        marginBottom: 24,
    },
    inputGroup: {
        flexDirection: "column",
    },
    inputLabel: {
        fontFamily: "Poppins_500Medium",
        fontWeight: "500",
        fontSize: 14,
        lineHeight: 20,
        color: "#667085",
        marginBottom: 4,
    },
    input: {
        backgroundColor: "#fff",
        borderRadius: 8,
    },
    inputContent: {
        fontFamily: "Poppins_400Regular",
        fontWeight: "400",
        fontSize: 16,
        lineHeight: 24,
        color: "#98A2B3",
        paddingHorizontal: 12,
        height: 48,
    },
    forgotPassword: {
        fontFamily: "Poppins_500Medium",
        fontWeight: "500",
        fontSize: 14,
        lineHeight: 20,
        color: "#336095",
        textAlign: "right",
        marginTop: 12,
        marginBottom: 24,
    },
    button: {
        borderRadius: 8,
        backgroundColor: "#00387A",
        width: "100%",
        alignSelf: "center",
    },
    buttonLabel: {
        fontFamily: "Poppins_700Bold",
        fontWeight: "700",
        fontSize: 16,
        lineHeight: 24,
        color: "#FFFFFF",
    },
});
