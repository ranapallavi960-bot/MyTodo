import React from 'react';
import { Text, View ,Image} from 'react-native';
import styles from './styles';

function SplashScreen() {
  return (
    <View style={styles.container}>
      <Image style={styles.splashImage} source={require('../../assets/images/app-logo.png')}/>
      <Text style={styles.textColor}>Hello this is MyTodo App</Text>
    </View>
  );
}

export default SplashScreen;
