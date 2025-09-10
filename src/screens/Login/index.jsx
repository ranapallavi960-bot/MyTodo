import React, { useState } from 'react';
import {
  TextInput,
  View,
  Text,
  SafeAreaView,
  Pressable,
  Image,
  ScrollView,
} from 'react-native';
import styles from './styles';
import { AUTH_DETAIL } from '../../utils/constants';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

function LoginScreen(props) {
  const navigation = useNavigation();
  const [myData, setmyData] = useState(false);
  const [inputField, setInputField] = useState({
    email: '',
    confirmEmail: '',
    password: '',
    confirmPassword: '',
  });

  const [inputFieldError, setInputFieldError] = useState({
    emailError: '',
    confirmEmailError: '',
    passwordError: '',
    confirmPasswordError: '',
  });

  // const[passwordError,setPasswordError]=useState(false)
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const name = 'Pallavi';
  const age = 29;

  console.log(myData);
  const onhandleChange = (value, field) => {
    console.log('value==', value);
    console.log('field==', field);

    if ({ inputField })
      setInputField(inputField => {
        return {
          ...inputField,
          [field]: value,
        };
      });

    setInputFieldError(inputFieldError => {
      return {
        ...inputFieldError,
        [`${field}Error`]:
          field == 'email' && !emailRegex.test(value)
            ? 'Invalid email format.'
            : '',
      };
    });
  };

  // function onSubmit(value) {
  //   console.log('error= ', inputFieldError);
  //   // return navigation.navigate('BottomTabs');

      

  //   if (
  //     inputField.email == AUTH_DETAIL.EMAIL &&
  //     inputField.password == AUTH_DETAIL.PASSWORD
  //   ) {
  //     const params = {
  //       name: 'Pallavi',
  //       age: 21,
  //     };
  //     navigation.navigate('BottomTabs', params);
  //   } else {
  //     if (inputField.email !== AUTH_DETAIL.EMAIL) {
  //       setInputFieldError(inputFieldError => {
  //         return {
  //           ...inputFieldError,
  //           emailError: !inputField.email
  //             ? 'this is required'
  //             : 'Email is not matched',
  //         };
  //       });
  //     }

  //     if (inputField.password !== AUTH_DETAIL.PASSWORD) {
  //       setInputFieldError(inputFieldError => {
  //         return {
  //           ...inputFieldError,
  //           passwordError: !inputField.password
  //             ? 'this is required'
  //             : 'Password is not matched',
  //         };
  //       });
  //     }
  //   }
  // }

  const callAsyncFunctaion =  async (value) => {
    try {
    await AsyncStorage.setItem('login', value);
    navigation.navigate("BottomTabs")
  } catch (e) {
    console.log("error", e)
    // saving error
  }

  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View>
          {/* <Image  source={{uri:"https://plus.unsplash.com/premium_photo-1664474619075-644dd191935f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aW1hZ2V8ZW58MHx8MHx8fDA%3D"}}  /> */}
          <Image
            source={require('../../assets/images/pathify-logo.jpg')}
            style={styles.logo}
          />
        </View>

        <View style={styles.heading}>
          <Text style={styles.headingText}>Login</Text>
        </View>

        <Text> Email</Text>
        <TextInput
          style={styles.input}
          placeholder="username@gamil.com"
          value={inputField.email}
          onChangeText={value => onhandleChange(value, 'email')}
        />
        {inputFieldError.emailError && (
          <Text style={styles.errorText}>{inputFieldError.emailError}</Text>
        )}

        {!inputFieldError.emailError && (
          <Text>{inputFieldError.emailError}</Text>
        )}

        {inputFieldError.confirmEmailError && (
          <Text style={styles.errorText}>
            {inputFieldError.confirmEmailError}
          </Text>
        )}

        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          placeholder="**********"
          value={inputField.password}
          onChangeText={value => onhandleChange(value, 'password')}
          secureTextEntry
        />
        {inputFieldError.passwordError && (
          <Text style={styles.errorText}>{inputFieldError.passwordError}</Text>
        )}
        <View style={styles.submitBtn}>
          <Pressable
             disabled={!inputField.email || !inputField.password ? true : false}
            onPress={() => callAsyncFunctaion("true")}
          >
            <Text style={styles.pressableBtn}>Submit</Text>
          </Pressable>
        </View>

        <View style={styles.option}>
          <View style={styles.line}></View>

          <View>
            <Text style={styles.optionText}>or</Text>
          </View>
          <View style={styles.line}></View>
        </View>

        <View style={styles.otherLoginOptions}>
          <View style={styles.loginOption}>
            <View>
              <Image
                source={require('../../assets/images/gmail_logo.png')}
                style={styles.loginOptionImage}
              />
            </View>
            <View>
              <Text style={styles.loginOptionContent}>Continue with Gmail</Text>
            </View>
          </View>

          <View style={styles.loginOption}>
            <View>
              <Image
                source={require('../../assets/images/Facebook_logo.png')}
                style={styles.loginOptionImage}
              />
            </View>
            <View>
              <Text style={styles.loginOptionContent}>
                Continue with Facebook
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export default LoginScreen;
