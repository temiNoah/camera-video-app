import { Colors } from "@/constants/Colors";
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { CameraMode } from "expo-camera";
import { Asset, getAssetsAsync } from "expo-media-library";
import { SymbolView } from "expo-symbols";
import { useEffect, useState } from "react";
import { FlatList, ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
//import { ScrollView } from "react-native-reanimated/lib/typescript/Animated";
import { Image } from 'expo-image';
interface MainRowActionsProps{
    handleTakePicture: ()=>void;
    cameraMode:CameraMode;
    isRecording:boolean;
}

export default function MainRowActions({cameraMode,handleTakePicture,isRecording} :MainRowActionsProps){
    const [assets , setAssets]= useState<Asset[]>([]);

    useEffect(()=>{
        getAlbums()
    },[])
   
    async function getAlbums() {
        // const fetchAlbums = await getAlbumsAsync();
        const albumAssets = await getAssetsAsync({
            //album:fetchAlbums[0],
            mediaType:'photo',
            sortBy:'creationTime',
            first:4
        });
        setAssets(albumAssets.assets)
    }
  return(
    <View style={styles.container}>
        <FlatList
        inverted
        showsHorizontalScrollIndicator={false}
        data={assets}
        renderItem={({item})=>(
            <Image 
               key={item.id}
               source={item.uri}
               style={{
                width:40,
                height:40,
                borderRadius:5
               }}

            />
        )}
        horizontal
        contentContainerStyle={{gap:6}}
        />
        <TouchableOpacity onPress={handleTakePicture}>
            <SymbolView
              name={
                cameraMode==='picture'?"circle":isRecording?'record.circle':'circle.circle'
              }
              size={90}
              type="hierarchical"
              tintColor={isRecording? Colors.light.snapPrimary:'White'}
              animationSpec={{
                effect:{
                    type:isRecording?"pulse":'bounce'
                },
                repeating:isRecording
              }}
              fallback={
                   <MaterialCommunityIcons 
                        name={
                            cameraMode === 'picture' ? "circle-outline" : 
                            isRecording ? "record-circle" : // Perfect match
                            "circle-double" // Perfect match
                        }
                        size={90} 
                        color={isRecording ? Colors.light.snapPrimary : "white"}
                        />
              }
           
            />
        </TouchableOpacity>
        <ScrollView contentContainerStyle={{gap:2}} showsHorizontalScrollIndicator={false} horizontal>
        {
            [0,1,2,3].map((item)=>(
                <SymbolView
                   key={item}
                   name="face.dashed"
                   size={40}
                   type="hierarchical"
                   tintColor={'white'}
                   fallback={
                    <Ionicons name="scan-circle" size={40} color="white" />
                   }
                />
            ))}
       </ScrollView>
    </View>
  )
}

const styles=StyleSheet.create({
    container:{
       width:'100%',
       flexDirection:'row',
       alignItems:'center',
       justifyContent:'center',
       position:'absolute',
       bottom:45,
       height:100
    }
})