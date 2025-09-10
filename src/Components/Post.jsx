import React, { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

const Post = props => {
  const [islike, setIsLike] = useState(false);

  const { userId, id, title, body, onPress } = props;
  return (
    <View style={styles.container}>
      <Pressable style={styles.box1}>
        <Image
          style={styles.profileImage}
          source={{
            uri: 'https://plus.unsplash.com/premium_photo-1664474619075-644dd191935f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2V8ZW58MHx8MHx8fDA%3D',
          }}
        />

        <Text
          style={{ flex: 1, fontSize: 20 }}
          ellipsizeMode="tail"
          numberOfLines={1}
        >
          {title}
        </Text>
      </Pressable>

      <Pressable onPress={onPress}>
        <Text >{body}</Text>
      </Pressable>

      <View style={styles.line}></View>
      <View style={styles.likeCommentBtns}>
        <Pressable onPress={() => setIsLike(prev => !prev)}>
          {!islike ? (
            <Image
              style={styles.likePic}
              source={require('../assets/images/unlike.png')}
            />
          ) : (
            <Image
              style={styles.likePic}
              source={require('../assets/images/like.png')}
            />
          )}
        </Pressable>
        <Pressable>
          <Image
            style={styles.commentPic}
            source={require('../assets/images/comment.png')}
          />
        </Pressable>
      </View>
    </View>
  );
};

export default Post;

const styles = StyleSheet.create({
  container: {
    padding: 15,
    marginBottom: 10,
    backgroundColor: '#ede5f3',
  },
  profileImage: {
    width: 50,
    height: 50,
    borderRadius: 50,
    resizeMode: 'cover',
    marginBottom: 20,
    marginRight: 5,
  },
  box1: {
    flexDirection: 'row',
    flex: 1,
    gap: 5,
  },
  line: {
    backgroundColor: '#bcbcbc',
    width: '100%',
    height: 1,

    marginVertical: 15,
  },

  likePic: {
    width: 25,
    height: 25,
  },
  commentPic: {
    width: 25,
    height: 25,
  },
  likeCommentBtns: {
    flexDirection: 'row',
    gap: 10,
  },
});
