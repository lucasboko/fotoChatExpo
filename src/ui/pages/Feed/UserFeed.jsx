import React, { useContext, useEffect, useState, useRef } from 'react';
import {
    Text,
    View,
    Pressable,
    ScrollView,
    ImageBackground,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { IconOutline, IconFill } from "@ant-design/icons-react-native";
import { Feather } from '@expo/vector-icons';
import { MaterialIcons } from '@expo/vector-icons';


import { styles, colors } from '~/styles/styles'
import { STATIC_URL } from '~/env'
import { useGetUser } from '~/hooks/hooks'
import { FeedImage } from '~/pages/Feed/FeedImage'
import { useAppContext } from '~/context/AppContext'
import { FCButton } from '~/components/FCButton'
import { ProfilePicture } from '~/components/ProfilePicture'

export const UserFeed = props => {

    const scrollRef = useRef()
    const navigation = useNavigation();

    const [show, setDetails] = useState(false)
    const [user, setUserProfile] = useState(undefined)
    const { authedUser } = useAppContext()

    const preLoad = async () => {

        let temp_user = null

        if (props.isLoggedInUser) {
            temp_user = authedUser
        } else {
            temp_user = await useGetUser(props.route.params.user._id)
        }

        setUserProfile(temp_user)

    }

    useEffect(() => {
        preLoad();
    }, [])


    const scrollToTop = () => {
        scrollRef.current?.scrollTo({ y: 0, animated: true });
    }
    
    return (
        <ScrollView
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            style={[styles.bgWhite, { padding: 10, marginBottom: 0 }]}
            ref={scrollRef}
            onContentSizeChange={() => scrollToTop()}
        >
            {
                user
                    ? <>
                        <View style={[{
                            alignItems: 'center',
                            flexDirection: 'column',
                            gap: 20,
                            marginBottom: 30
                        }]}>

                            <ProfilePicture
                                profilepic={user.profilepic}
                                style={[styles.userFeedProfilePic, { width: 90, height: 90, marginTop: 10, borderColor: colors.gold, borderWidth: 3 }]}
                            />
                            <View style={{ alignItems: 'center', }}>
                                <Text style={[styles.fw700, styles.fs16,]}>
                                    {user.firstname} {user.lastname}
                                </Text>
                                <Text >{user.country}, {user.city}</Text>
                            </View>

                            <Text style={[{ textAlign: 'center', }]}>{user.description}</Text>

                            <View style={{ width: '100%', flexDirection: 'row', flex: 1, gap: '20%' }}>
                                {
                                    user._id === authedUser._id
                                        ? <FCButton
                                            label="Edit profile"
                                            icon="edit"
                                            labelStyle={[styles.fs14]}
                                            buttonStyle={{ marginBottom: 0 }}
                                            iconSize={18}
                                            onPress={() => navigation.navigate('EditProfile')}
                                        />
                                        : <>
                                            <FCButton
                                                label="Message"
                                                icon={<Feather name="message-square" size={18} color={colors.white} />}
                                                labelStyle={[styles.fs14]}
                                                buttonStyle={{ marginBottom: 0 }}
                                                width='47.5%'
                                                iconSize={18}
                                                onPress={() => navigation.navigate(
                                                    'ChatRoom',
                                                    {
                                                        user: {
                                                            _id: user.id,
                                                            firstname: user.firstname,
                                                            lastname: user.lastname,
                                                            username: user.username,
                                                            profilepic: user.profilepic
                                                        }
                                                    }
                                                )}
                                            />

                                            <FCButton
                                                label="What's in my bag"
                                                icon={<MaterialIcons name="control-camera" size={18} color={colors.white} />}
                                                labelStyle={[styles.fs14]}
                                                buttonStyle={[styles.bgGold, { marginBottom: 0 }]}
                                                onPress={() => setDetails(!show)}
                                                width='47.5%'
                                            />
                                        </>
                                }
                            </View>
                            <View style={{ width: '100%', gap: 0 }}>
                                {
                                    show && <View style={{
                                        borderRadius: 3,
                                        borderColor: '#eee',
                                        borderWidth: 1,
                                        padding: 10
                                    }}>
                                        <View style={{
                                            flexDirection: 'row',
                                            gap: 5,
                                            padding: 10,
                                            ...user.cameras.size > 1 ? null : { alignItems: 'center' }
                                        }}>
                                            <IconOutline name='camera' style={[styles.fcGold]} size={22} />
                                            <View style={{ flexGrow: 1 }}>
                                                {user.cameras.map((c, i) => <Text key={i} style={[styles.fs14, { paddingLeft: 5 }]} >{c}</Text>)}
                                            </View>
                                        </View>
                                        <View style={{
                                            flexDirection: 'row',
                                            gap: 5,
                                            padding: 10,
                                            ...user.cameras.size > 1 ? null : { alignItems: 'center' }
                                        }}>
                                            <MaterialIcons name="camera" style={[styles.fcGold]} size={22} />
                                            <View style={{ flexGrow: 1 }}>
                                                {user.lenses.map((l, i) => <Text key={i} style={[styles.fs14, { paddingLeft: 5 }]} >{l}</Text>)}
                                            </View>
                                        </View>
                                    </View>
                                }
                            </View>

                        </View>


                        {user._fotos.map((f, i) =>
                            <View key={f._id} style={{ marginTop: 20, marginBottom: 20 }} >
                                <FeedImage
                                    source={`${STATIC_URL}/${f.pathname}`}
                                    likes={f.likes}
                                    onPress={() => navigation.navigate(
                                        'ImageSpecification',
                                        {
                                            _id: f._id,
                                            user: {
                                                _id: user._id,
                                                firstname: user.firstname,
                                                lastname: user.lastname,
                                                username: user.username,
                                                profilepic: user.profilepic
                                            }
                                        }
                                    )}
                                />
                            </View>
                        )}
                    </>
                    : <View style={{ width: '100%', height: '100%', flex: 1, alignItems: 'center' }}>
                        <Text style={[styles.fcGold, styles.fs22]}>Loading...</Text>
                    </View>
            }
        </ScrollView>
    );

}