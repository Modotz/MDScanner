import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';


export default function TabLayout() {
    return (
        // <Stack screenOptions={{ headerShown: false }}>
        //   <Stack.Screen name="index" />
        //   <Stack.Screen name="about" />
        //   {/* dan lain-lain */}
        // </Stack>

        <Tabs
            screenOptions={{
                tabBarActiveTintColor: '#4DBDF1',
                headerStyle: {
                    backgroundColor: '#4DBDF1',
                },
                headerShadowVisible: false,
                //headerShown: false, // ini jika tidak mau ada header
                headerTintColor: '#fff',
                tabBarStyle: {
                    backgroundColor: '#fff',
                },
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Home',
                    tabBarIcon: ({ color, focused }) => (
                        <Ionicons name={focused ? 'home-sharp' : 'home-outline'} color={color} size={24} />
                    ),
                }}
            />
            <Tabs.Screen
                name="qrcode"
                options={{
                    title: 'QR Code',
                    tabBarIcon: ({ color, focused }) => (
                        <Ionicons name={focused ? 'qr-code' : 'qr-code-outline'} color={color} size={24} />
                    ),
                }}
            />
            <Tabs.Screen
                name="qrscanner"
                options={{
                    title: 'Scanner',
                    headerShown: false,
                    tabBarIcon: ({ color, focused }) => (
                        <Ionicons name={focused ? 'qr-code' : 'qr-code-outline'} color={color} size={24} />
                    ),
                }}
            />
            <Tabs.Screen
                name="about"
                options={{
                    title: 'About',
                    tabBarIcon: ({ color, focused }) => (
                        <Ionicons name={focused ? 'information-circle' : 'information-circle-outline'} color={color} size={24} />
                    ),
                }}
            />
        </Tabs>
    );
}
