import React from 'react';
import { View, Image, Text } from 'react-native'

import { styles } from '~/styles/styles'

export const ChatBubble = props => {

    return !props.isSender
        ? <Recipient {...props} />
        : <Sender {...props} />
};

const Recipient = props => {
    const isSender = false;
    return <View style={[styles.chatBublleRecipientWrapper,  { marginBottom: 10 }]}>
        <Image
            source={props.user.profilepic}
            style={styles.chatBubbleRecipientImage}
        />
        <View style={[styles.chatBubbleRecipientBox]}>
            <View style={[styles.chatBulleReceipient]}>
                <Text style={[styles.fs16, styles.fw500]}>{props.msg}</Text>
            </View>
            <Text style={[styles.fs10, styles.fcGold]}>3:00PM</Text>
        </View>
    </View>
};


const Sender = props => {

    const isSender = true;
    return <View style={[styles.chatBublleSenderWrapper ]}>
        <View style={[styles.chatBulleSender]}>
            <Text style={[styles.fs16, styles.fcWhite, styles.fw500]}>{props.msg}</Text>
        </View>
        <View style={[styles.chatBubbleSenderSeen]}>
            <Text style={[styles.fs10, , styles.fcGold]}>3:00PM</Text>
            <Image
                source={props.authedUser.profilepic}
                style={styles.chatBubbleSeenImage}
            />
        </View>
    </View>
}