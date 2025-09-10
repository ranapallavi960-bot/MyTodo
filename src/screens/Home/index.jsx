



import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import styles from './styles';
import Post from '../../Components/Post';
import { useNavigation } from '@react-navigation/native';

const HomeScreen = () => {

  const navigation = useNavigation();
  const [data, setdata] = useState([]);
  const [activeIndicator, setactiveIndicator] = useState(false);
  const [error, seterror] = useState();
  // const getAPIData = async () => {
  //   //api call
  //   const url = 'https://jsonplaceholder.typicode.com/posts/1';
  //   let result = await fetch(url);
  //   result = await result.json();
  //   setdata(result);
  // };
  // useEffect(() => {
  //   getAPIData();
  // }, []);

  const getAPIData = async () => {
    setactiveIndicator(true);
    seterror(null);

    try {
      const url = 'https://jsonplaceholder.typicode.com/posts';
      let result = await fetch(url);
      result = await result.json();
      setdata(result);
    } catch {
      seterror('Something went wrong!');
    } finally {
      setactiveIndicator(false);
    }
  };

  useEffect(() => {
    getAPIData();
  }, []);

  
const click = (id) => {
    navigation.navigate('PostDetail',{id:id,});
  };
console.log("dataaa:", data)
  return (
    <View contentContainerStyle={styles.container}>
      <View style={styles.horizontal}>
        {activeIndicator ? <ActivityIndicator color="black" />:
            <FlatList
              data={data}
              renderItem={({ item }) => (
                <Post                  
                  title={item.title}
                  body={item.body}
                  onPress={() => click(item.id)}
                />
              )}
            />
          }
      </View>
    </View>
  );
};
export default HomeScreen;


