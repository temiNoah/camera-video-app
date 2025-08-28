import BottomRowTools from '@/components/BottomRowTools';
import CameraTools from '@/components/CameraTools';
import MainRowActions from '@/components/MainRowActions';
import PictureView from '@/components/PictureView';
import QRCodeButton from '@/components/QRCodeButton';
import VideoViewComponent from '@/components/VideoView';
import { BarcodeScanningResult, CameraMode, CameraView, FlashMode } from 'expo-camera';
import * as WebBrowser from 'expo-web-browser';
import { useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


export default function HomeScreen() {
   const cameraRef = useRef<CameraView>(null);
   const [cameraMode , setCameraMode] = useState<CameraMode>('picture');
   const [qrCodeDetected , setQrCodeDetected] = useState<string>("");
   const [isBrowsing ,setIsBrowsing] = useState<boolean>(false);
   const timeoutRef = useRef<NodeJS.Timeout | number >(null);
   const [cameraZoom , setCameraZoom] = useState<number>(0);
   const [cameraTorch , setCameraTorch] = useState<boolean>(false);
   const [cameraFacing , setCameraFacing] = useState<"front"|"back">("back");
   const [cameraFlash , setCamerFlash] = useState<FlashMode>("off");
   const[picture,setPicture] = useState<string>("") ;//https://picsum.photos/seed/696/3000/2000
   const[video ,setVideo] = useState<string>('');//https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4
   const[isRecording,setIsRecording] = useState<boolean>(false);

   async function toggleRecord() {
    if(isRecording){
      cameraRef.current?.stopRecording();
      setIsRecording(false)
    }
    else{
      setIsRecording(true);
      const response = await cameraRef.current?.recordAsync();
      setVideo(response!.uri)
    }
    
   }
   async function handleOpenQRCode(){
    setIsBrowsing(true);
    const browserResult = await WebBrowser.openBrowserAsync(qrCodeDetected,{presentationStyle:WebBrowser.WebBrowserPresentationStyle.FORM_SHEET})
    if(browserResult.type ==='cancel'){
      setIsBrowsing(false)
    }
   }

   function handleBarcodeScanned(scanningResult:BarcodeScanningResult){
      if(scanningResult.data){
        console.log("temi:" ,scanningResult.data)
        setQrCodeDetected(scanningResult.data)
        // if()
      }

      if(timeoutRef.current){
        clearTimeout(timeoutRef.current)
      }
      
      timeoutRef.current = setTimeout(()=>{
        setQrCodeDetected('')
      },1000)
   }

   async function handleTakePicture() {
     const response =await cameraRef.current?.takePictureAsync({});
     console.log("ghgh" ,response?.uri)
     setPicture(response!.uri)
   }

   if(isBrowsing) return <></>

   if(picture) return <PictureView picture={picture} setPicture={setPicture} />

    if(video) return <VideoViewComponent video={video} setVideo={setVideo} />
  return(
    <View style={{ flex: 1, position: 'relative' }}> 
            <CameraView 
              ref={cameraRef} 
              style={StyleSheet.absoluteFillObject}
              mode={cameraMode}
              zoom={cameraZoom}
              flash={cameraFlash}
              enableTorch={cameraTorch}
              facing={cameraFacing}
              barcodeScannerSettings={{
                barcodeTypes: ['qr']
              }}
              onBarcodeScanned={handleBarcodeScanned}
            />
           <SafeAreaView style={{flex:1}}>
                    <View style={{flex:1}}>
                        {qrCodeDetected ? <QRCodeButton handleOpenQRCode={handleOpenQRCode}/> : null }

                        <CameraTools 
                          cameraFlash={cameraFlash}
                          cameraTorch={cameraTorch}
                          cameraZoom={cameraZoom}
                          setCameraFacing={setCameraFacing}
                          setCameraTorch={setCameraTorch}
                          setCameraFlash={setCamerFlash}
                          setCameraZoom={setCameraZoom}


                        />
                       
                          <MainRowActions 
                            cameraMode={cameraMode} 
                            handleTakePicture={cameraMode === 'picture' ? handleTakePicture : toggleRecord} 
                            isRecording={isRecording}
                          />
                        
                          <BottomRowTools 
                            setCameraMode={setCameraMode} 
                            cameraMode={cameraMode}
                          />
                      
                  </View>
          </SafeAreaView>
    </View>


    // <View style={{flex:1}}>
    //   <CameraView 
    //      ref={cameraRef} 
    //      style={{flex:1}} 
    //      mode={cameraMode}
    //      barcodeScannerSettings={{
    //       barcodeTypes:['qr']
    //      }}
    //      onBarcodeScanned={handleBarcodeScanned}
    //    >
    //     <MainRowActions cameraMode={cameraMode} handleTakePicture={()=>{}} isRecording={false}/>
    //     <BottomRowTools setCameraMode={setCameraMode} cameraMode={cameraMode}/>
    //   </CameraView>
    // </View>
  )
  // return (
  //   <ParallaxScrollView
  //     headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
  //     headerImage={
  //       <Image
  //         source={require('@/assets/images/partial-react-logo.png')}
  //         style={styles.reactLogo}
  //       />
  //     }>
  //     <ThemedView style={styles.titleContainer}>
  //       <ThemedText type="title">Welcome!</ThemedText>
  //       <HelloWave />
  //     </ThemedView>
  //     <ThemedView style={styles.stepContainer}>
  //       <ThemedText type="subtitle">Step 1: Try it</ThemedText>
  //       <ThemedText>
  //         Edit <ThemedText type="defaultSemiBold">app/(tabs)/index.tsx</ThemedText> to see changes.
  //         Press{' '}
  //         <ThemedText type="defaultSemiBold">
  //           {Platform.select({
  //             ios: 'cmd + d',
  //             android: 'cmd + m',
  //             web: 'F12',
  //           })}
  //         </ThemedText>{' '}
  //         to open developer tools.
  //       </ThemedText>
  //     </ThemedView>
  //     <ThemedView style={styles.stepContainer}>
  //       <ThemedText type="subtitle">Step 2: Explore</ThemedText>
  //       <ThemedText>
  //         {`Tap the Explore tab to learn more about what's included in this starter app.`}
  //       </ThemedText>
  //     </ThemedView>
  //     <ThemedView style={styles.stepContainer}>
  //       <ThemedText type="subtitle">Step 3: Get a fresh start</ThemedText>
  //       <ThemedText>
  //         {`When you're ready, run `}
  //         <ThemedText type="defaultSemiBold">npm run reset-project</ThemedText> to get a fresh{' '}
  //         <ThemedText type="defaultSemiBold">app</ThemedText> directory. This will move the current{' '}
  //         <ThemedText type="defaultSemiBold">app</ThemedText> to{' '}
  //         <ThemedText type="defaultSemiBold">app-example</ThemedText>.
  //       </ThemedText>
  //     </ThemedView>
  //   </ParallaxScrollView>
  // );
}

// const styles = StyleSheet.create({
//   titleContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 8,
//   },
//   stepContainer: {
//     gap: 8,
//     marginBottom: 8,
//   },
//   reactLogo: {
//     height: 178,
//     width: 290,
//     bottom: 0,
//     left: 0,
//     position: 'absolute',
//   },
// });
