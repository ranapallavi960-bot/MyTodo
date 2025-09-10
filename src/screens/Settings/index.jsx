import React from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import styles from './styles';


const SettingsScreen = () => {





  return (
    <View>
      <Pressable style={styles.logOutBox}>
        <View style={styles.setIcon}>
          <Image
            style={styles.logOutIcon}
            source={require('../../assets/images/logOut.png')}
          />
        </View>

      
          <Text style={styles.logOutText}>Log Out</Text>
        
      </Pressable>
    </View>
  );
};

export default SettingsScreen;
