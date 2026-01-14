import { StyleSheet, Dimensions } from 'react-native';

const screenWidth = Dimensions.get('screen').width;
const CHATBOX_ICON_SIZE = 30
const CHATBOX_FLEXBOX_GAP = 5

export const white = '#ffffff';
export const black = '#000000';
export const brightGrey = '#f1f1f1';
export const lightGrey = '#ccc';
export const darkGrey = '#555555';
export const gold = '#C68F01';
export const red = 'red';

export const colors = {
    white,
    black,
    brightGrey,
    lightGrey,
    darkGrey,
    gold,
    red,
}

const fs36 = { fontSize: 36 }
const fs30 = { fontSize: 30 }
const fs28 = { fontSize: 28 }
const fs26 = { fontSize: 26 }
const fs24 = { fontSize: 24 }
const fs22 = { fontSize: 22 }
const fs20 = { fontSize: 20 }
const fs18 = { fontSize: 18 }
const fs16 = { fontSize: 16 }
const fs14 = { fontSize: 14 }
const fs12 = { fontSize: 12 }
const fs10 = { fontSize: 10 }
const fs8 = { fontSize: 8 }


export const styles = StyleSheet.create({

    fs36: [fs36],
    fs30: [fs30],
    fs28: [fs28],
    fs26: [fs26],
    fs24: [fs24],
    fs22: [fs22],
    fs20: [fs20],
    fs18: [fs18],
    fs16: [fs16],
    fs14: [fs14],
    fs12: [fs12],
    fs10: [fs10],
    fs8: [fs8],

    fcWhite: { color: white },
    fcRed: { color: red },
    fcBlack: { color: black },
    fcBrightGrey: { color: brightGrey },
    fcLightGrey: { color: lightGrey },
    fcDarkGrey: { color: darkGrey },
    fcGold: { color: gold },

    bgWhite: { backgroundColor: white },
    bgBlack: { backgroundColor: black },
    bgRed: { backgroundColor: red },
    bgBrightGrey: { backgroundColor: brightGrey },
    bgLightGrey: { backgroundColor: lightGrey },
    bgDarkGrey: { backgroundColor: darkGrey },
    bgGold: { backgroundColor: gold },

    fw900: { fontWeight: 900 },
    fw800: { fontWeight: 800 },
    fw700: { fontWeight: 700 },
    fw600: { fontWeight: 600 },
    fw500: { fontWeight: 500 },


    wrapper: {
        backgroundColor: white,
        // alignItems: 'center', 
        flexDirection: 'column', 
        padding: 20,
        paddingLeft: 10,
        paddingRight: 10,
        gap: 20 
    },

    userMenuItem: (focused) => {
        return [{
            width: 30,
            height: 30,
            borderColor: focused ? gold : white,
            borderWidth: focused ? 3 : 0,
            borderRadius: 100
        }]
    },


    // CHATS
    chatBoxMain: [{
        // flex: 1,
        width: screenWidth - 50,
        flexDirection: 'row',
        width: '100%',
        gap: CHATBOX_FLEXBOX_GAP,
        padding: 2,
    }],
    chatBoxPrefix: [{
        width: 30,
        display: 'flex',
    }],
    chatBoxSuffix: [{
        width: 30,
        
        display: 'flex',

    }],
    chatBoxTextInput: [{
        ...fs16,
        display: 'flex',
        width: screenWidth - 50,
        borderRadius: 50,
        paddingTop: 10,
        paddingLeft: 10,
        paddingRight: 12,
        paddingBottom: 5,
        backgroundColor: 'white',
    }],

    senderSeen: [{
        flex: 1,
        flexDirection: 'row',
        gap: 5,
    }],

    chatBublleSenderWrapper: [{
        flex: 1,
        flexDirection: 'column',
        gap: 5,
        marginBottom: 10, 
        alignItems: 'flex-end', 
        justifyContent: 'right'
    }],

    chatBulleSender: [{
        maxWidth: 250,
        width: 'auto',
        display: 'flex',
        paddingTop: 10,
        paddingBottom: 10,
        paddingLeft: 15,
        paddingRight: 15,
        borderRadius: 20,
        backgroundColor: black,
        color: white
    }],

    chatBubbleSenderSeen: [{ 
        flex: 1, 
        flexDirection: 'row', 
        gap: 5 
    }],

    chatBublleRecipientWrapper: [{
        flex: 1,
        flexDirection: 'row',
        gap: 5,
        marginBottom: 10,
    }],

    chatBubbleRecipientBox: [{ 
        flexGrow: 1, 
        display: 'flex', 
        flexDirection: 'column', 
        gap: 5, 
        alignItems: 'flex-start'
    }],

    chatBubbleRecipientImage: [{
        width: 30,
        height: 30,
        display: 'flex',
        borderRadius: 100
    }],

    chatBubbleSeenImage: [{
        width: 15,
        height: 15,
        borderRadius: 100
    }],

    chatBubbleRecipientMsg: [{
        flexGrow: 1,
        display: 'flex',
    }],

    chatBulleReceipient: [{
        maxWidth: 250,
        display: 'flex',
        paddingTop: 10,
        paddingBottom: 10,
        paddingLeft: 15,
        paddingRight: 15,
        borderRadius: 20,
        backgroundColor: brightGrey,
        color: black
    }],

    chatConvo: [{
        flexDirection: 'row',
        height: 80,
        alignItems: 'center',
        paddingLeft: 20,
        gap: 15
    }],
    chatListItemOption: [{
        width: 75,
        height: 80,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: black,
        borderRightWidth: 1,
        borderColor: white
    }],
    chatListItemOptionIcon: [{
        ...fs24,
        color: white
    }],
    chatListItemMoreIcon: [{
        display: 'flex',
        height: 80,
        alignItems: 'center',
        justifyContent: 'center',
        width: 50,
    }],



    // SEARCH
    searchWrapper: [{
        alignItems: 'center',
        height: 140,
        borderColor: 'white',
        backgroundColor: 'white',
        paddingTop: 65,
        borderBottomWidth: 1,
        position: 'fixed',
        top: 0
    }],



    // FEED

    userFeedProfilePic: [{
        width: 90,
        height: 90,
        borderRadius: 100,
        display: 'flex',

    }],

    feedProfilePic: [{
        width: 40,
        height: 40,
        borderRadius: 100,
        display: 'flex',

    }],

    fotoAuthor: [{
        flex: 1,
        flexDirection: 'row',
        display: 'flex',
        paddingLeft: 10,
        height: 70,
        justifyContent: 'center',
        paddingRight: 10,

    }],

    fotoAuthorPressable: [{
        flexDirection: 'row',
        height: 70,
        alignItems: 'center',
        gap: 15,
    }],

    fotoAuthorInfo: [{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center'
    }],
    fotoAuthorOption: [{
        display: 'flex',
        width: 40,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center'
    }],

    fotoWrap: [{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        height: screenWidth / 1.4
    }],

    fotoImage: [{
        width: screenWidth - 20,
        height: screenWidth / 1.4,
        borderRadius: 3
    }],

    splashScreen: [{
        flex: 1,
    }],
    splashImage: {
        flex: 1,
        alignItems: 'center',
    },
    text: {
        color: 'white',
        fontSize: 42,
        lineHeight: 84,
        fontWeight: 'bold',
        textAlign: 'center',
        backgroundColor: black,
    },

    navigatorContainer: [{
        backgroundColor: white,
    }],
    container: [{
        flex: 1,
        width: '100%',
        backgroundColor: white,
    }],

    checkBox: [{
        backgroundColor: white,
        borderRadius: 1,
        borderWidth: 1,
        borderColor: darkGrey,
        borderStyle: 'solid',
        height: 15,
        width: 15,
    }],

    inputWrapper: [{
        backgroundColor: white,
        borderRadius: 0,
        paddingTop: 5,
        paddingBottom: 5,
        borderBottomWidth: 1,
        borderColor: lightGrey,
        borderStyle: 'solid',
        width: '100%',
        marginBottom: 20,
    }],
    inputPrefix: [{
        width: 35,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
    }],
    inputSuffix: [{
        width: 40,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
    }],
    inputMain: (prefix, suffix) => {
        return [{

            display: 'flex',
            flexGrow: 1,
            flexDirection: 'row',
            alignItems: 'left',
            flex: 1,
            flexWrap: 'wrap',
            paddingLeft: prefix ? 0 : 0,
            paddingRight: suffix ? 0 : 15,
            justifyContent: 'center'
        }]
    },
    inputField: [{
        color: black,
        width: '100%',
        paddingTop: 3,
        paddingBottom: 3,
        fontSize: 18
    }],
    inputLabel: [{
        width: '100%',
        color: darkGrey,
    }],
    inputError: [{
        width: '100%',
        color: red,
    }],
    button: ({ pressed }) => [{

        backgroundColor: black,
        borderRadius: 3,
        color: white,
        paddingTop: 15,
        paddingBottom: 15,
        width: '85%',
        marginTop: 7.5,
        marginBottom: 7.5,
        opacity: pressed ? 0.8 : 1.0,
        justifyContent: 'center',
        alignItems: 'center'

    }],
    buttonLink: ({ pressed }) => [{

        backgroundColor: 'transparent',
        borderRadius: 3,
        color: black,
        marginTop: 20,
        marginBottom: 20

    }]
});

export const chatStyles = {
    textArera: {
        width: `calc(100%)`,
        resize: 'none',
        overflowX: 'hidden',
        minHeight: '18px',
        maxHeight: '80px',
        overflowY: 'scroll',
        borderRadius: '0px',
        padding: '0px',
        backgroundColor: '#fafafa',
        border: '0px solid #aaa',
        outline: '0',
        fontSize: '14px',

    },
    textAreraWrapper: val => {
        return {
            float: 'left',
            width: `calc(100% - ${val ? 32 : 0}px)`,
            backgroundColor: '#fafafa',
            padding: '4px 12px 3px 10px',
            borderRadius: '15px',
            maxHeight: '100px',
            overflowY: 'hidden',
            border: '1px solid #eee',
            alignItems: 'center',
        }
    },
    sendButton: {
        fontSize: '24px',
        position: 'sticky',
        color: '#CFAA4B',
        marginLeft: '8px',
        marginTop: '2px',
    },
    body: {
        padding: '10px 20px',
        backgroundColor: 'white',
        height: 'calc(100vh - 140px)',
        overflowY: 'scroll',
        position: 'fixed',
        width: '100%',
        top: '65px'
    },
    header: {
        height: '70px',
        padding: '0px 20px 0px 20px',
        position: 'sticky',
        top: 0,
        zIndex: 1,
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        backgroundColor: white,
        borderBottom: '1px solid #fefefe'
    },
    headerTitle: {
        fontSize: '16px',
        color: 'black',
        fontWeight: '600',
        marginLeft: '15px'
    },
    headerIcon: {
        // fontSize: '15px',
        marginRight: '20px',
        color: 'black',
    },
    footer: {
        minHeight: '2px',
        position: 'fixed',
        height: '80px',
        bottom: 0,
        zIndex: 1,
        width: '100%',
        alignItems: 'center',
        padding: '10px 10px 5px 10px',
        backgroundColor: white,
        borderTop: '1px solid #dbdbdb'
    },
    bubble: isSender => {
        return {
            maxWidth: '250px',
            display: 'flex',
            float: isSender && 'right',
            minWidth: '80px',
            padding: '10px',
            borderRadius: '15px',
            lineHeight: '16px',
            fontWeight: '500',
            backgroundColor: isSender ? 'black' : '#f0f0f0',
            color: isSender ? white : black
        }
    },
    seen: {
        color: '#666',
        fontSize: '8px',
        padding: '0 10px',
    },

    chatItem: {
        padding: '0px 0 20px 0'
    },
    listWrapper: {
        width: '100%',
        padding: '0',
        // borderBottom: '1px solid #f0f0f0'
    },

    recipientName: {
        fontWeight: '600',
        margin: 0,
        paddingLeft: '10px',
        fontSize: '12px',
    },

    preview: {
        fontSize: '12px',
        lineHeight: '14px',
        paddingLeft: '10px'
    },

    more: {
        color: gold,
        fontSize: '16px',
        margin: '18px 20px 0 0px'
    }
}
