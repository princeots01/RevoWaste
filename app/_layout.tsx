import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'light' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="loading" options={{ headerShown: false }} />
        <Stack.Screen name="openingscreen" options={{ headerShown: false }} /> 
        <Stack.Screen name="home" options={{ headerShown: false }} />
        <Stack.Screen name="CreateAccount" options={{ headerShown: false }} />  
        <Stack.Screen name="Login" options={{ headerShown: false }} />
        <Stack.Screen name="ForgotPassword" options={{ headerShown: false }} /> 
        <Stack.Screen name="VerifyCode" options={{ headerShown: false }} />
        <Stack.Screen name="ResetPassword" options={{ headerShown: false }} />
        <Stack.Screen name="Congratulations" options={{ headerShown: false }} /> 
        <Stack.Screen name="plastic" options={{ headerShown: false }} /> 
        <Stack.Screen name="paper" options={{ headerShown: false }} /> 
        <Stack.Screen name="glass" options={{ headerShown: false }} />   
        <Stack.Screen name="metal" options={{ headerShown: false }} /> 
        <Stack.Screen name="ewaste" options={{ headerShown: false }} /> 
        <Stack.Screen name="guidelinesplastic" options={{ headerShown: false }} />  
        <Stack.Screen name="guidelinesPaper" options={{ headerShown: false }} />
        <Stack.Screen name="glassguildline" options={{ headerShown: false }} /> 
        <Stack.Screen name="metalguidlines" options={{ headerShown: false }} /> 
        <Stack.Screen name="ewasteguildlines" options={{ headerShown: false }} />  
        <Stack.Screen name="sellScreen" options={{ headerShown: false }} />    
        <Stack.Screen name="profile" options={{ headerShown: false }} /> 
        <Stack.Screen name="account" options={{ headerShown: false }} />
        <Stack.Screen name="edit" options={{ headerShown: false }} />
        <Stack.Screen name="recurring" options={{ headerShown: false }} /> 
        <Stack.Screen name="contact" options={{ headerShown: false }} />
        <Stack.Screen name="terms" options={{ headerShown: false }} />  
        <Stack.Screen name="privacy" options={{ headerShown: false }} />  
        <Stack.Screen name="about" options={{ headerShown: false }} /> 
        <Stack.Screen name="location" options={{ headerShown: false }} /> 
        <Stack.Screen name="logout" options={{ headerShown: false }} /> 
        <Stack.Screen name="scan" options={{ headerShown: false }} /> 
        <Stack.Screen name="map" options={{ headerShown: false }} /> 
        <Stack.Screen name="notifications" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />  
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
