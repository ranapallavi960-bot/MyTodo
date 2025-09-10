import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

const UserProfile = () => {
const navigation=useNavigation()


const onClick=()=>{
 navigation.navigate('FollowingFollowers');
}


  return (
    <View style={styles.container}>
      <View style={styles.displayProfile}>
        <Image
          style={styles.profileImage}
          source={require('../assets/images/block1.png')}
        />
      </View>

      <Pressable onPress={()=>onClick()} style={styles.pressableBtn}>

<Text style={styles.followersFollowingBtn}>Followers</Text>
<Text style={styles.followersFollowingBtn}>Following</Text>


      </Pressable>

      <View style={styles.containerContent}>
        <View style={styles.aboutUser}>
          <Image
            style={styles.userIcon}
            source={require('../assets/images/user.png')}
          />
          <View>
            <Text style={styles.setTitle}>Name</Text>
            <Text style={styles.setDescription}>Pallavi Rana</Text>
          </View>
        </View>

        <View style={styles.aboutUser}>
          <Image
            style={styles.userIcon}
            source={require('../assets/images/about.png')}
          />
          <View>
            <Text style={styles.setTitle}>About</Text>
            <Text style={styles.setDescription}>Hey there! i am using ToDo</Text>
          </View>
        </View>

        <View style={styles.aboutUser}>
          <Image
            style={styles.userIcon}
            source={require('../assets/images/contact.png')}
          />
          <View>
            <Text style={styles.setTitle}>Contact</Text>
            <Text style={styles.setDescription}>9834759367</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default UserProfile;

const styles = StyleSheet.create({
  container: {
    flex:1,
    backgroundColor:"#ede5f3"
  },
  profileImage: {
    width: 170,
    height: 170,
    borderRadius: 100,
    resizeMode: 'cover',
    
  },
  displayProfile: {
    alignItems: 'center',
    marginVertical: 20,
  },
  containerContent: {
    paddingLeft: 20,
  },
  userIcon: {
    width: 20,
    height: 20,
    tintColor:"grey"
  },
  aboutUser: {
    flexDirection: 'row',
    marginVertical: 10,
    alignItems: 'center',
    gap: 10,
  },
  setTitle: {
    fontSize: 16,
    fontWeight:"bold"
  },
  pressableBtn:{
    flexDirection:"row",
    gap:20,
    justifyContent:"center",
    marginVertical:20,
     backgroundColor:"#e2d3edff",
    textAlign:"center",
    padding:10,
    width:"60%",
    alignSelf:"center",
    borderRadius:10,
    justifyContent:"space-evenly"

  },
  setDescription:{
    color:"grey"
  },
  followersFollowingBtn:{
    // width:80,
    // backgroundColor:"pink",
    // textAlign:"center",
    // padding:5
  }
});
