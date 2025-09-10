import { StyleSheet } from "react-native";


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#ede5f3",
        padding: "2%",
        

    },
    setTitle: {
        fontSize: 18,
        fontWeight: "bold"
    },
    setTaskDateAdd: {
        flexDirection: "row",
        justifyContent: "space-between"

    },

    setMyInputData: {
        backgroundColor: "#e2d3edff",
        padding: 10,
        elevation: 5,
        borderWidth: 1,
        borderColor: "#ddbdf4ff",

        marginVertical: 10
    },

    setAdd: {
        width: 30,
        height: 30,
        justifyContent: "center",
        backgroundColor: "#d3c1e0ff",
        borderRadius: 50,
        alignItems: "center",
        marginTop: 15

    },
    box1: {
        marginVertical: 20,
        gap: 10,
        marginHorizontal: 10

    },
    setAddIcon: {
        width: 20,
        height: 20,
        fontSize: 16,
    },
    setPressableBtn: {
        alignItems: "center",
        backgroundColor: "#e2d3edff",
        padding: 10,
        width: "20%",
        borderWidth: 1,
        borderColor: "#ddbdf4ff",
        elevation: 5,
        alignSelf: "flex-end"
    },
    tasksBtns: {
        flexDirection: "row",
        marginTop: 30,
        paddingHorizontal: 10,
        marginBottom: 20
    },

    pendingTaskBtn: {

        backgroundColor: "#e2d3edff",
        alignItems: "center",
        padding: 5
    },
    completedTaskBtn: {

        backgroundColor: "#e2d3edff",
        alignItems: "center",
        padding: 5
    },

    
    activeBtn: {
        backgroundColor: "#bc98fbff",
        padding: 5
    },
    setTask: {
        fontSize: 20,
        fontWeight: "bold",
        // marginVertical:10
    },
    toDoListBox: {
        flexDirection: "row",
        justifyContent: "space-between", 
        backgroundColor: "#e2d3edff",
        alignItems: "center",
        paddingHorizontal: 10,
        paddingVertical: 10,
        borderWidth: 1,
        borderColor: "#ddbdf4ff",
        elevation: 5,
        marginHorizontal: 10,
        marginVertical: 5
    },

     toDoListItems:{
        flexDirection:"row",
        alignItems:"center",
        // width:'50%',
        flex:1,
        gap:5
     },

  toDoListBoxCompleted: {
        flexDirection: "row",
        // justifyContent: "space-between",
        justifyContent:'flex-start',
        // width:'100%',
        backgroundColor: "#80ac07ff",
        alignItems: "center",
        paddingHorizontal: 10,
        paddingVertical: 10,
        borderWidth: 1,
        borderColor: "#5f953eb7",
        elevation: 5,
        marginHorizontal: 10,
        marginVertical: 5
    },

    toDoListIcons: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10
    },
    deleteIcon: {
        width: 20,
        height: 20
    },

    editIcon: {
        width: 20,
        height: 20
    },

setDeleteEditIcons:{
    flexDirection:"row",
    gap:10
},

    completeIcon: {
        width: 13,
        height: 13,
        alignSelf:"center",
        
        // tintColor:""
    },
    checkBox:{
        borderWidth:1,
        width:20,
        height:20,
        backgroundColor:"white",
        justifyContent:"center",
        // borderColor:""
    },
    date:{
        fontSize:12
    },
    noFoundTask:{
     alignSelf:"center",
    flex:1,
    //  backgroundColor:"grey",
     justifyContent:"center"
    },

})
export default styles;