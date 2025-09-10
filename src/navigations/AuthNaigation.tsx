import React from 'react';

import LoginScreen from '../screens/Login';
import BottomTabNavigation from './BottomTabNavigation';
import PostDetail from '../screens/PostDetail';
import FollowingFollowers from '../screens/FollowingFollowers';
import SettingsScreen from '../screens/Settings';
import { Stack } from './navigation.config';


const AuthNavigation: React.FC = () => {
  return (
    <Stack.Navigator
      initialRouteName="Login"
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="BottomTabs" component={BottomTabNavigation} />
      <Stack.Screen
        name="PostDetail"
        component={PostDetail}
        options={{
          headerShown: true,
          title: '',
        }}
      />
      <Stack.Screen
        name="FollowingFollowers"
        component={FollowingFollowers}
        options={{
          headerShown: true,
          title: '',
        }}
      />
      <Stack.Screen
        name="SettingsScreen"
        component={SettingsScreen}
        options={{
          headerShown: false,
          title: '',
        }}
      />
    </Stack.Navigator>
  );
};

export default AuthNavigation;
