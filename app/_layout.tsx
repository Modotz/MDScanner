import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    // <Stack>
    //   <Stack.Screen name="(tabs)" options={{ headerShown: false, headerBackTitle: ''}} />
    // </Stack>

    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: '#4DBDF1',
        },
        headerShown: false,
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="details" />
    </Stack>
  );
}
