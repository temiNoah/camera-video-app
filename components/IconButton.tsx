import { MaterialCommunityIcons } from '@expo/vector-icons';
import { SFSymbol, SymbolView } from 'expo-symbols';
import React, { ComponentProps } from 'react';
import { StyleProp, TouchableOpacity, ViewStyle } from 'react-native';

const ICON_SIZE=25;
const CONTAINER_PADDING=5;
const CONTAINER_WIDTH=34;

interface IconButtonProps{
    iosName:SFSymbol;
    androidName:ComponentProps<typeof MaterialCommunityIcons>["name"];
    containerStyle?:StyleProp<ViewStyle>;
    onPress?:()=>void;
    width?:number;
    height?:number;
}
export default function IconButton({iosName,androidName,containerStyle,onPress,width,height}:IconButtonProps) {
  return (
   <TouchableOpacity onPress={onPress} style={[{
    backgroundColor:'#00000050',
    padding:CONTAINER_PADDING,
    borderRadius:(CONTAINER_WIDTH + CONTAINER_PADDING *2)/2,
    width:CONTAINER_WIDTH
   },containerStyle]}>
     <SymbolView 
       name={iosName} 
       size={ICON_SIZE}
       style={width && height ?{width,height}:{}}
       tintColor={"white"}
       fallback={<MaterialCommunityIcons size={ICON_SIZE} name={androidName} color={"white"}/>}></SymbolView>
   </TouchableOpacity>
  )
}

