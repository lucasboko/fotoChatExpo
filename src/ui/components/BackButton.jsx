import React, { useContext } from 'react';
import { Text, View, Image, Pressable } from 'react-native'
import { IconOutline } from "@ant-design/icons-react-native";


import { styles } from '~/styles/styles'
import { useAppContext } from '~/context/AppContext'
import { ProfilePicture } from '~/components/ProfilePicture'

export const BackButton = props => {

    const { authedUser } = useAppContext()
    
    let user = props.data.user
    let isLoggedInUser = user._id === authedUser._id
    const { navigation } = props.data
    
    const goToFeed =
        isLoggedInUser
            ? () => navigation.goBack()
            : () => navigation.navigate(
                'UserFeed',
                { user: { _id: user._id, firstname: user.firstname, lastname: user.lastname, profilepic: user.profilepic } }
            )
            

    return <View style={{ flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center', gap: 10, paddingRight: 30 }}>
        <IconOutline name="left" size={20} onPress={() => navigation.goBack()} />

        <View style={{ flexGrow: 1, flexDirection: 'row', gap: 10, alignItems: 'center' }}>
            <Pressable onPress={goToFeed} >
                <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center', }}>
                    <ProfilePicture profilepic={user.profilepic} style={{ width: 30, height: 30, display: 'flex', borderRadius: 100 }} />
                    <Text style={[styles.fw700]}>{user.firstname} {user.lastname}</Text>
                </View>
            </Pressable>
        </View>
        {
            !isLoggedInUser
            && <View style={{ width: 30, display: 'flex' }}>

                <IconOutline
                    name="send"
                    size={30}
                    onPress={() => navigation.navigate(
                        'ChatRoom',
                        {
                            user: { ...user }
                        }
                    )}
                />
            </View>
        }
    </View>

}
