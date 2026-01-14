import React from 'react';
import { View, ScrollView, Image, Pressable, Dimensions, Alert, Text } from 'react-native';
import Swipeable from 'react-native-swipeable';
import { IconOutline } from "@ant-design/icons-react-native";
import { chats } from '../../dataMock'


import { styles } from '~/styles/styles'

export const ChatsList = props => {

    return (
        <ScrollView
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            style={[styles.bgWhite]}
        >
            {
                chats.map(c => <ChatPreview key={c._id} user={c} {...props} />)
            }
        </ScrollView>

    );
}



const ChatPreview = props => {

    const { user } = props

    const rightButtons = [
        // <View style={{ flex: 1, flexDirection: 'row', width: 150 }}>
        // </View>, <View />
        <Pressable style={styles.chatListItemOption}
            onPress={() => props.navigation.navigate(
                'ChatRoom',
                { user: { _id: user.id, first_name: user.first_name, last_name: user.last_name, user_name: user.user_name, profilepic: user.profilepic } }
            )}
        >
            <IconOutline name="message" style={styles.chatListItemOptionIcon} />
        </Pressable>,
        <Pressable
            style={styles.chatListItemOption}
            onPress={() => props.navigation.navigate(
                'UserFeed',
                { user: { _id: user._id, firstname: user.firstname, lastname: user.lastname, profilepic: user.profilepic } }
            )}
        >
            <IconOutline name="user" style={styles.chatListItemOptionIcon} />
        </Pressable>
    ];

    return (
        <Swipeable rightButtons={rightButtons}>
            <Pressable onPress={() => props.navigation.navigate(
                'ChatRoom',
                { user: { id: user.id, first_name: user.first_name, last_name: user.last_name, user_name: user.user_name, profilepic: user.profilepic } }
            )} >
                <View style={styles.chatConvo}>
                    <Image
                        source={props.user.profilepic}
                        style={[styles.feedProfilePic, { width: 60, height: 60 }]}
                    />
                    <View style={{ flex: 1, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                        <Text style={[styles.fcBlack, styles.fw700, styles.fs16]}>{props.user.first_name}  {props.user.last_name}</Text>
                        <View style={{ display: 'flex' }}>
                            <Text style={[styles.fcDarkGrey, styles.fs16]} numberOfLines={2} ellipsizeMode='tail'>
                                {props.user.msg}
                            </Text>
                        </View>
                    </View>
                    <View style={[styles.chatListItemMoreIcon]}  >
                        <IconOutline name="more" style={[styles.fcLightGrey, styles.fs24]} />
                    </View>
                </View>
            </Pressable>
        </Swipeable>
    )

}