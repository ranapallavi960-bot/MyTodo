import { StyleSheet } from 'react-native'

const styles = StyleSheet.create({


    logOutIcon: {
        width: 20,
        height: 20,

    },
    logOutBox: {
        flexDirection: "row",
        paddingLeft: 15,
        marginVertical: 20,
        gap: 5,
        alignItems: "center"
    },
    setIcon: {
        width: 30,
        height: 30,
        justifyContent: "center",
        backgroundColor: "#e2d3edff",
        borderRadius: 50,
        alignItems: "center",
        padding: 25
    },
    logOutText: {
        color: "red",
        fontWeight: "bold"
    },
})

export default styles