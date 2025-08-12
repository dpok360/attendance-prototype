// import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
// import Attendance from "@/app/(tabs)/attendance";
// import Dashboard from "@/app/(tabs)/dashboard";
// import Profile from "@/app/(tabs)/profile";
// import DashboardSvg from "@/assets/svg/icons/dashboard-svg.svg"
// import AttendanceSvg from "@/assets/svg/icons/attendance-svg.svg"
// import ProfileSvg from "@/assets/svg/icons/profilesvg.svg"
//
//
// const Tab = createBottomTabNavigator()
//
// export default function TabsLayout() {
//     return (
//         <Tab.Navigator
//             screenOptions={({route}) => ({
//                 tabBarShowLabel: true,
//                 tabBarActiveTintColor: 'black',
//                 tabBarInactiveTintColor: '#98A2B3',
//                 tabBarStyle: {
//                     width: "100%",
//                     height: 74,
//                     borderTopColor: 'rgba(0,0,0,0.1)',
//                     borderTopWidth: 1,
//                     backgroundColor: '#FFFFFF',
//                     borderTopLeftRadius: 16,
//                     borderTopRightRadius: 16,
//                     shadowColor: '#00000040',
//                     shadowOffset: {width: 0, height: -2},
//                     shadowOpacity: 0.25,
//                     shadowRadius: 4,
//                     elevation: 8,
//                     paddingTop: 8,
//                 },
//                 tabBarLabelStyle: {
//                     fontFamily: 'OpenSans_500Medium',
//                     fontWeight: '500',
//                     fontStyle: 'normal',
//                     fontSize: 10,
//                     lineHeight: 14,
//                     letterSpacing: 0,
//                     textAlign: 'center',
//                     paddingTop: 2,
//
//                 },
//                 tabBarIcon: ({color, size}) => {
//                     switch (route.name) {
//                         case 'dashboard':
//                             return <DashboardSvg width={size} height={size} fill={color}/>;
//                         case 'attendance':
//                             return <AttendanceSvg width={size} height={size} fill={color}/>;
//                         case 'profile':
//                             return <ProfileSvg width={size} height={size} fill={color}/>;
//                         default:
//                             return null;
//                     }
//                 },
//             })}
//         >
//             <Tab.Screen name="dashboard" component={Dashboard} options={{headerShown: false}}/>
//             <Tab.Screen name="attendance" component={Attendance} options={{headerShown: false}}/>
//             <Tab.Screen name="profile" component={Profile} options={{headerShown: false}}/>
//         </Tab.Navigator>
//     );
// }
import { Tabs } from 'expo-router';
import DashboardSvg from '@/assets/svg/icons/dashboard-svg.svg';
import AttendanceSvg from '@/assets/svg/icons/attendance-svg.svg';
import ProfileSvg from '@/assets/svg/icons/profilesvg.svg';

export default function TabsLayout() {
    return (
        <Tabs
            screenOptions={({ route }) => ({
                tabBarActiveTintColor: 'black',
                tabBarInactiveTintColor: '#98A2B3',
                tabBarShowLabel: true,
                tabBarStyle: {
                    height: 74,
                    borderTopLeftRadius: 16,
                    borderTopRightRadius: 16,
                    backgroundColor: '#FFFFFF',
                    borderTopColor: 'rgba(0,0,0,0.1)',
                    borderTopWidth: 1,
                    shadowColor: '#00000040',
                    shadowOffset: { width: 0, height: -2 },
                    shadowOpacity: 0.25,
                    shadowRadius: 4,
                    elevation: 8,
                    paddingTop: 8,
                },
                tabBarLabelStyle: {
                    fontSize: 10,
                    fontWeight: '500',
                    lineHeight: 14,
                    textAlign: 'center',
                    paddingTop: 2,
                    fontFamily: 'OpenSans_500Medium', // make sure font loaded in root layout
                },
                tabBarIcon: ({ color, size }) => {
                    switch (route.name) {
                        case 'dashboard':
                            return <DashboardSvg width={size} height={size} fill={color} />;
                        case 'attendance':
                            return <AttendanceSvg width={size} height={size} fill={color} />;
                        case 'profile':
                            return <ProfileSvg width={size} height={size} fill={color} />;
                        default:
                            return null;
                    }
                },
            })}
        >
            <Tabs.Screen
                name="dashboard"
                options={{
                    title: 'Dashboard',
                    headerShown: false,
                }}
            />
            <Tabs.Screen
                name="attendance"
                options={{
                    title: 'Attendance',
                    headerShown: false,
                }}
            />
            <Tabs.Screen
                name="profile"
                options={{
                    title: 'Profile',
                    headerShown: false,
                }}
            />
        </Tabs>
    );
}
