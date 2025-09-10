import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    //  justifyContent:"center",
    padding: 15,
  },
  heading: {
    justifyContent: "center",
    alignItems: "center",

  },
  headingText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#000000"
  },

  label: {
    color: "#000000"
  },

  input: {
    backgroundColor: "#eeeeee",
    borderWidth: 2,
    borderRadius: 5,
    borderColor: "#000000",
    padding: 10,
    margin: 10,
    
  },
  errorText: {
    color: "red",
  },
  pressableBtn: {
    backgroundColor: "#32a852",
    padding: 10,
    textAlign: "center",
    borderRadius: 5,
   
    //  justifyContent:"center"
  },

  logo: {
    height: 200,
    width: 200,
    resizeMode: 'contain',
    alignSelf: 'center'

  },
  line: {
    backgroundColor: "#bcbcbc",
    width: 110,
    height: 1,
    margin: 5
  },
  option: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    padding: 5
  },
  optionText: {
    color: "#000000"
  },
  loginOptionImage: {
    width: 40,
    height: 40
  },
  loginOption: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    padding: 5,
    borderWidth: 1,
    borderColor: "#f3f6f4",
    margin: 10
  },
  otherLoginOptions: {

  },
  loginOptionContent: {
    color: "#000000"
  },
  disabledButton: {
    color: "#eeeeee"

  },
  enableButton: {
    color: "#32a852"
  }



});

export default styles;