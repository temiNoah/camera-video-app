import { saveToLibraryAsync } from 'expo-media-library';
import { shareAsync } from 'expo-sharing';
import { useVideoPlayer, VideoView } from 'expo-video';
import * as React from 'react';
import { Alert, View } from 'react-native';
import IconButton from './IconButton';


interface VideoViewComponentProps{
   video:string;
   setVideo:React.Dispatch<React.SetStateAction<string>>;
}
export default function VideoViewComponent({video,setVideo}:VideoViewComponentProps){
   const videoRef = React.useRef<VideoView>(null);
   const[isPlaying ,setIsPlaying] =React.useState(true)
   const player = useVideoPlayer(video,(player)=>{
      player.loop =true;
      player.muted=true
      player.play();

   });

   React.useEffect(()=>{
      const subscription = player.addListener("playingChange" ,(isPlaying)=>{
         setIsPlaying(isPlaying.isPlaying)
      });
      return ()=>{
          subscription.remove()
      }
   },[player])
  return(
    <View>
        <View style={{position:'absolute',right:6,zIndex:1 ,paddingTop:50,gap:16}}>
            <IconButton
               iosName='arrow.down'
               androidName='content-save'
               onPress={async ()=>{
                await saveToLibraryAsync(video);
                Alert.alert("Picture saved")
               }}
            />

            <IconButton
               iosName='square.dashed'
               androidName='close'
               onPress={ ()=>{
               }}
            />

             <IconButton
               iosName='circle.dashed'
               androidName='close'
               onPress={ ()=>{
               }}
            />

            <IconButton
               iosName={isPlaying ? 'play':'pause'}
               androidName={isPlaying ? 'play':'pause'}
               onPress={ ()=>{
                  if(isPlaying){
                     player.pause()
                  }else{
                     player.play()
                  }
                  setIsPlaying(!isPlaying)
               }}
            />

             <IconButton
               iosName='square.and.arrow.up'
               androidName='share'
               onPress={ async()=>{
                await shareAsync(video)
               }}
            />
        </View>
        <View style={{position:'absolute',zIndex:1,paddingTop:60,left:6}}>
             <IconButton
               iosName='xmark'
               androidName='close'
               onPress={ ()=>{
                  setVideo("")
               }}
            />
        </View>
       <VideoView
       ref={videoRef}
       style={{
         width:'100%',
         height:'100%'
       }}
       player={player}
      allowsFullscreen
      nativeControls={true}
       />
    </View>
  )  
}