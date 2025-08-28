import { Alert, Button, StyleSheet } from 'react-native';

import { HelloWave } from '@/components/HelloWave';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
//import { SymbolView } from 'expo-symbols'; 
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCameraPermissions, useMicrophonePermissions } from 'expo-camera';
import { usePermissions } from 'expo-media-library';
import { router } from 'expo-router';


export default function OnboardingScreen() {
    const[cameraPermissions , requestCameraPermissions ] = useCameraPermissions();
     const[microphonePermissions , requestMicrophonePermissions ] = useMicrophonePermissions();
      const[mediaLibraryPermission , requestMediaLibraryPermissions ] = usePermissions();

   async function handleContnue() {
     const allPermissions = await requestAllPermissions();
     if(allPermissions){
        //
        router.replace("/(tabs)")
     }else{
        Alert.alert("To continue please provide permissions in settings")
     }
   }

   async function requestAllPermissions() {
    const cameraStatus = await requestCameraPermissions();
    if(!cameraStatus.granted){
        Alert.alert("Error" , "Camera permission is required");
        return false
    }

    const microphoneStatus = await requestMicrophonePermissions();
    if(!microphoneStatus.granted){
        Alert.alert("Error" , "microphone permission is required");
        return false
    }

    const mediaLibraryStatus = await requestMediaLibraryPermissions();
    if(!mediaLibraryStatus.granted){
        Alert.alert("Error" , "media library permission is required");
        return false
    }

    await AsyncStorage.setItem("hasOpened","true")
    return true
    
   }


  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        // <SymbolView name="camera.circle" size={250} type="hierarchical" animationSpec={{ effect:{type:"bounce"}}} tintColor={Colors.dark.snapPrimary} fallback={}/>
<MaterialIcons name="photo-camera" size={250} color="your-color-here" />
        // <Image
        //   source={require('@/assets/images/partial-react-logo.png')}
        //   style={styles.reactLogo}
        // />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Snapchat camera!</ThemedText>
        <HelloWave />
      </ThemedView>
      <ThemedText>Welcome friend</ThemedText>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">camera permission</ThemedText>
        <ThemedText>
          📸 For taking pictures
        </ThemedText>
      </ThemedView>

      <Button title="continue" onPress={handleContnue}/>
      
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
