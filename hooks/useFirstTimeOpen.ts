import AsyncStorage from '@react-native-async-storage/async-storage';
import * as React from 'react';

export function useFirstTimeOpen(){
    const [isFirstTime, setIsFirstTime]= React.useState(false);
     const [isLoading, setIsLoading]= React.useState(false);

     React.useEffect(()=>{
        async function checkFirstTime() {
            try{
                const hasOpened =await AsyncStorage.getItem("hasOpened")
                if(hasOpened === null){
                    setIsFirstTime(true)
                }else{
                    setIsFirstTime(false)
                }
            }catch(e){
                console.error("error getting local first",e)
            }finally{
                setIsLoading(false)
            }
        }
        checkFirstTime();

     },[])

     return{isFirstTime , isLoading}
}