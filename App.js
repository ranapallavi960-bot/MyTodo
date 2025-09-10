import { StatusBar, StyleSheet, useColorScheme, View, Button, Alert, } from 'react-native';
import {  useEffect, useState } from 'react';
import SplashScreen from './src/screens/Splash';
import { NavigationContainer } from '@react-navigation/native';
import {} from '@react-native-async-storage/async-storage'
import AuthNavigation from './src/navigations/AuthNaigation';
import MainNavigation from './src/navigations/MainNaigation';
import AsyncStorage from '@react-native-async-storage/async-storage';


function App() {
  const [isSplash, setIsSplash] = useState(true);
  const [isLogin ,setLogin] = useState(false)
  
 
  const getData = async () => {
  try {
    const value = await AsyncStorage.getItem('login');
    console.log("value",value)
    if (value !== null) {
      setLogin(value)
    }
  } catch (e) {
    // error reading value
  }
};



console.log("is", isLogin)
  useEffect(() => {
    getData()
    
    const myTimeout = setTimeout(() => {
      setIsSplash(false);
      console.log("This is timeout function")
    }, 2000);

    return () => {
      clearTimeout(myTimeout);
    }
  }, [])

  if (isSplash) {
    return <SplashScreen />
  }

  return (
    <NavigationContainer>
      {isLogin ? <MainNavigation/> : <AuthNavigation/> }
  

    </NavigationContainer>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
