import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { AntDesign, MaterialIcons, FontAwesome5, Ionicons } from "@expo/vector-icons";

const Tab = createMaterialTopTabNavigator();

export default function TabsLayout() {
    return (
        <Tab.Navigator
            tabBarPosition="bottom"
            screenOptions={{
                tabBarShowLabel: false,
                tabBarShowIcon: true,
                tabBarStyle: {
                    backgroundColor: "white",
                    borderTopColor: "rgba(0,0,0,0.1)",
                    borderTopWidth: 1,
                },
                tabBarIndicatorStyle: {
                    backgroundColor: "black",
                    position: "absolute",
                    top: -1,
                },
                tabBarActiveTintColor: "black",
                tabBarInactiveTintColor: "gray",
            }}
        >
            <Tab.Screen
                name="dashboard"
                options={{
                    tabBarIcon: ({ color }) => <AntDesign name="dashboard" size={26} color={color} />,
                }}
            />
            <Tab.Screen
                name="classes"
                options={{
                    tabBarIcon: ({ color }) => <MaterialIcons name="class" size={26} color={color} />,
                }}
            />
            <Tab.Screen
                name="attendance"
                options={{
                    tabBarIcon: ({ color }) => <FontAwesome5 name="clipboard-list" size={26} color={color} />,
                }}
            />
            <Tab.Screen
                name="profile"
                options={{
                    tabBarIcon: ({ color }) => <Ionicons name="person-outline" size={26} color={color} />,
                }}
            />
        </Tab.Navigator>
    );
}
