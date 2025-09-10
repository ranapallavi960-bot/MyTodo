import React from 'react';
import { StyleSheet, View } from 'react-native';
import UserProfile from '../../Components/UserProfile';

const ProfileScreen = () => {
  return (
    <View style={styles.comtainer}>
      <UserProfile />
    </View>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  comtainer: {
    flex: 1,
  },
});
