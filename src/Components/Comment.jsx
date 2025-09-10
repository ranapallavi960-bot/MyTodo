import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

const Comment = props => {
  const { name, body } = props;
  return (
    <View style={styles.container}>
      <Image
        style={styles.profileImage}
        source={{
          uri: 'https://plus.unsplash.com/premium_photo-1664474619075-644dd191935f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2V8ZW58MHx8MHx8fDA%3D',
        }}
      />

      <View>
        <Text
        style={{ flex: 1, fontSize: 16 }}
          ellipsizeMode="tail"
          numberOfLines={1}
          
        >
          {name}
        </Text>
        <Text >{body}</Text>
       
      </View>
    </View>
  );
};

export default Comment;

const styles = StyleSheet.create({
  container: {
    padding: 15,
    flexDirection: 'row',
    marginBottom: 10,
    flex: 1,
    gap: 5,
    width:"80%"
  },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 50,
    resizeMode: 'cover',
    marginBottom: 20,
    marginRight: 5,
  },
});
