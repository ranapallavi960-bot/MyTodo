import React from 'react';
import HomeScreen from '../screens/Home';
import { Tab } from './navigation.config';
import  Icon  from 'react-native-vector-icons/Ionicons'
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5'
import ProfileScreen from '../screens/Profile';
import SettingsScreen from '../screens/Settings';
import Todo from '../screens/ToDo';



const BottomTabNavigation = () => {
  const getTabBarIcon = (routeName, focused, color, size) => {
    let iconName;
    console.log("iconName:",routeName)
    if (routeName === 'Home') {
      iconName = focused ? 'home' : 'home-outline';
    }
     else if (routeName === 'Profile') {
      iconName = focused ? 'person' : 'person-outline';
    }
     else if (routeName === 'Settings') {
      iconName = focused ? 'settings' : 'settings-outline';
    }
    if(routeName==='Todo'){
      return <FontAwesome5 name={'tasks'} size={size} color={color} />
    }
    return <Icon name={iconName} size={size} color={color} />;
  };

  return (
   
    <Tab.Navigator
    initialRouteName='Home'
    screenOptions={({route})=>({
      // headerShown:false,
      tabBarIcon:({focused,color,size})=>getTabBarIcon(route.name,focused,color,size),
      tabBarActiveTintColor:"#000000",
      tabBarInactiveTintColor:"#bcbcbc",
      tabBarStyle:{
      }
    })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Todo" component={Todo} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
     
    </Tab.Navigator>
    
  );
};

export default BottomTabNavigation;
