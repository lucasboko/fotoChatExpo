import React, { useContext, useEffect, useRef } from 'react';
import {
    Text,
    View,
    Pressable,
    Image,
    ScrollView,
    KeyboardAvoidingView,
    TouchableWithoutFeedback,
    Keyboard,
    Platform,
    Alert
} from 'react-native';

import { styles } from '~/styles/styles'
import { useAppContext } from '~/context/AppContext'
import { ChatBubble } from './ChatBubble'
import { ChatBox } from './ChatBox'

import { chatRoomData } from '../../dataMock'


export const ChatRoom = props => {

    const scrollRef = useRef()
    const user = props.route.params.user;
    const { authedUser } = useAppContext()

    const scrollViewSizeChanged = (height) => {
        scrollRef.current?.scrollTo({ y: height - 90, animated: true });
    }

    return (

        <KeyboardAvoidingView
            behavior={Platform.OS == "ios" ? "padding" : "height"}
            keyboardVerticalOffset={85}
            enabled
            style={[styles.container, { backgroundColor: 'white' }]}
        >
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>

                <React.Fragment>
                    <ScrollView
                    showsVerticalScrollIndicator={false}
                    showsHorizontalScrollIndicator={false}
                        style={[styles.bgWhite, { padding: 10, flexGrow: 1 }]}
                        ref={scrollRef} onContentSizeChange={(width, height) => scrollViewSizeChanged(height)}
                    >
                        {
                            chatRoomData.map(c => <ChatBubble
                                key={c._id}
                                user={user}
                                authedUser={authedUser}
                                {...c}
                            />)
                        }
                    </ScrollView>
                    <View style={[styles.bgWhite, {
                        width: '100%', padding: 10, minHeight: 75,
                    }]} >
                        <ChatBox />
                    </View>
                </React.Fragment>

            </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
    );

}