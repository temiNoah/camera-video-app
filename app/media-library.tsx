import { Image } from "expo-image";
import { Asset, getAssetsAsync } from "expo-media-library";
import { useEffect, useState } from "react";
import { ScrollView } from "react-native";



export default function MediaLibrary(){
    const[assets,setAssets] = useState<Asset[]>([])
    
    useEffect(()=>{
         getAlbums()
    },[])

     async function getAlbums() {
            // const fetchAlbums = await getAlbumsAsync();
            const albumAssets = await getAssetsAsync({
                //album:fetchAlbums[0],
                mediaType:'photo',
                sortBy:'creationTime'
            });
            setAssets(albumAssets.assets)
        }

    return(
       <ScrollView contentContainerStyle={{paddingTop:50 , flexDirection:'row' ,flexWrap:'wrap'}}>
        {
            assets.map((photo)=>(
                <Image 
                    key={photo.id}
                    source={photo.uri}
                    style={{width:'25%' , height:100}}
                />
            ))
        }
       </ScrollView>
    )
}