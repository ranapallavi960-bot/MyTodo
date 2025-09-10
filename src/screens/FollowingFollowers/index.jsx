// import React from 'react'
// import { Image, StyleSheet, Text, View } from 'react-native'

// const FollowerFollowing = (props) => {
//     const{image,name,message}=props
//   return (
   
//        <View style={styles.box}>
//             <View style={styles.displayProfile}>
//               <Image style={styles.profileImage} source={image} />
//             </View>

//             <View style={styles.userDetail}>
//               <Text style={styles.userName}>{name}</Text>
//             </View>

//             <View style={styles.messageOption}>
//               <Text style={styles.setMessage}>{message}</Text>
//             </View>
//           </View>
    
//   )
// }

// export default FollowerFollowing

// const styles=StyleSheet.create({
//  box: {
//         flexDirection: "row",
//         alignItems: "center",
//         padding: 10

//     },
//     profileImage: {
//         width: 60,
//         height: 60,
//         borderRadius: 50,
//         resizeMode: 'cover'

//     },
//     displayProfile: {
//         margin: 10,
//         width:"20%",
//     },
//     userDetail:{
//         width:"30%",
       
//     },

//     userName: {
//         fontSize: 20,
//     },
//     messageOption:{
//      backgroundColor:"#e2d3edff",
//      padding:5,
//      width:"30%",
//    borderRadius:10,
//    margin:10
//     },
//     setMessage: {
//         fontSize: 16,
//         textAlign:"center"
//     },

// })

import React from 'react';
import {
  SafeAreaView,
  Text,
  Image,
  View,
  ScrollView,
  FlatList,
} from 'react-native';
import styles from './styles';
import { useRoute } from '@react-navigation/native';
import { userdata } from './data';
import FollowerFollowing from '../../Components/FollowerFollowing';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

function FollowingFollowers() {

    const insets = useSafeAreaInsets();
  
  console.log('usersata:', userdata[0].image);

  // const route = useRoute();
  // const {name,age}=route.params;
  return (
    <View style={styles.container}>
      <FlatList
      contentContainerStyle={{ paddingBottom: insets.bottom }}
        data={userdata}
        renderItem={({ item }) => (

          <FollowerFollowing
          image={item.image}
          name={item.name}
          message={item.message}
          />
         
        )}
      />
     
    </View>
  );
}

export default FollowingFollowers;