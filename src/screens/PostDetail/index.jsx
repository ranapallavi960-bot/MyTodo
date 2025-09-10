import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  ScrollView,
  Text,
  View,
} from 'react-native';
import Post from '../../Components/Post';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import styles from './styles';
import { useRoute } from '@react-navigation/native';
import Comment from '../../Components/Comment';

const PostDetail = () => {
  const route = useRoute();
  const [comments, setComments] = useState({});
  const [post, setPost] = useState({});
  const [postLoading, setPostLoading] = useState(true);
  const [commentLoading, setCommentLoading] = useState(true);
  const [error, seterror] = useState();
  const insets = useSafeAreaInsets();

  console.log('route:', route);
  console.log('post:', post);
  console.log('comments:', comments);
  const getAPIDataPost = async () => {
    try {
      const url = `https://jsonplaceholder.typicode.com/posts/${route.params.id}`;
      let result1 = await fetch(url);
      result1 = await result1.json();
      setPost(result1);
    } catch {
      seterror('Something went wrong!');
    } finally {
      setPostLoading(false);
    }
  };

  const getAPIDataComnts = async () => {
    seterror(null);

    try {
      const url = `https://jsonplaceholder.typicode.com/posts/${route.params.id}/comments`;
      let result2 = await fetch(url);
      result2 = await result2.json();
      setComments(result2);
    } catch {
      seterror('Something went wrong!');
    } finally {
      setCommentLoading(false);
    }
  };

  useEffect(() => {
    getAPIDataComnts();
    getAPIDataPost();
  }, []);

  return (
    // <SafeAreaView style={{paddingTop:0}} >
    <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom }}>
      <View style={styles.horizontal}>
        {postLoading ? (
          <ActivityIndicator color="black" />
        ) : (
          <View>
            <Post title={post.title} body={post.body} />
            <Text style={styles.commentHeading}>Comments</Text>
            { commentLoading  ? (
              <ActivityIndicator color="black" />
            ) : (
              <View>
                {comments.map((item, index) => (
                  <Comment key={index} name={item.name} body={item.body} />
                ))}
              </View>
            )}
          </View>
        )}
      </View>
    </ScrollView>
    // </SafeAreaView>
  );
};

export default PostDetail;
