import { useState } from 'react';
import {
    View,
    Text,
    Pressable,
    TextInput,
    Alert,
} from 'react-native'

import { styles } from '~/styles/styles'

import { IconOutline } from "@ant-design/icons-react-native";


export const MessageBox = () => {

    const [msg, setMsg] = useState()

    return (
        <View style={[{
                borderWidth: 1,
                borderRadius: 20,
                paddingTop: 3,
                paddingLeft: 3,
                paddingRight: 3,
                paddingBottom: 3,
                // flex: 1,
                width: '100%',
                flexDirection: 'row',
                backgroundColor: 'white',
                borderWidth: 1, width: '100%',
                flexDirection: 'row',
                borderColor: 'lightgrey', gap: 5,
            }]}>
            <TextInput
                editable
                multiline
                onChangeText={text => setMsg(text)}
                placeholder="What's on your mind..."
                value={msg}
                style={[

                    styles.fs16, styles.fw500,
                    {
                        display: 'flex',
                        width: 330,
                        borderRadius: 50,
                        borderWidth: 0,
                        borderColor: 'red',
                        paddingTop: 5,
                        paddingLeft: 15,
                        paddingRight: 15,
                        paddingBottom: 5,
                        backgroundColor: 'white'
                    }]}
            />
            <View style={[
                styles.bgBrightGrey,
                {
                    borderRadius: 50, width: 30, height: 30, paddingLeft: 2,
                    alignItems: 'center', justifyContent: 'center', display: 'flex'
                }]}>
                <IconOutline
                    name="send"
                    size={20}
                    style={[styles.fcGold, { transform: [{ rotate: '-90deg' }] }]}
                    onPress={() => Alert.alert('Sending message...')}
                />
            </View>
        </View>
    );
}

