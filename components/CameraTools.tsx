import { FlashMode } from 'expo-camera';
import { View } from 'react-native';
import IconButton from './IconButton';

interface CameraToolsProps{
    cameraZoom: number;
    cameraFlash : FlashMode;
    cameraTorch:boolean;
    setCameraZoom:React.Dispatch<React.SetStateAction<number>>;
    setCameraFlash:React.Dispatch<React.SetStateAction<FlashMode>>;
    setCameraFacing:React.Dispatch<React.SetStateAction<"front"|"back">>;
    setCameraTorch:React.Dispatch<React.SetStateAction<boolean>>;
}
export default function CameraTools({cameraZoom, cameraFlash ,cameraTorch ,setCameraFacing , setCameraFlash ,setCameraTorch,setCameraZoom}:CameraToolsProps){
    return(
        <View style={{
            position:'absolute',
            right:6,
            gap:16,
            zIndex:1
        }}>
            <IconButton 
               iosName={cameraTorch ? 'flashlight.off.circle':'flashlight.slash.circle'} 
               androidName='flash' 
               onPress={()=>{ setCameraTorch(prev=> !prev) }}
            />

             <IconButton 
               iosName={'arrow.triangle.2.circlepath.camera'} 
               androidName='camera-retake' 
               onPress={()=>{ setCameraFacing(prev=> prev==="back" ? "front":"back") }}
               width={25}
               height={21}
            />

              <IconButton 
               iosName={cameraFlash==='on'? 'bolt.circle':'bolt.slash.circle'} 
               androidName='lightning-bolt-circle' 
               onPress={()=>{ setCameraFlash(prev=> prev==="off" ? "on":"off") }}
            //    width={25}
            //    height={21}
            />

              <IconButton 
               iosName={'speaker'} 
               androidName='volume-high' 
               onPress={()=>{ }}
               width={25}
               height={21}
            />

              <IconButton 
               iosName={'plus.magnifyingglass'} 
               androidName='magnify-plus' 
               onPress={()=>{ if(cameraZoom < 1 ){ setCameraZoom(prev => prev + 0.01)} }}
            //    width={25}
            //    height={21}
            />

             <IconButton 
               iosName={'minus.magnifyingglass'} 
               androidName='magnify-minus' 
               onPress={()=>{ if(cameraZoom > 0 ){ setCameraZoom(prev => prev - 0.01)} }}
            //    width={25}
            //    height={21}
            />
        </View>
    )
}