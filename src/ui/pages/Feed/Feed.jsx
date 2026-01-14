import React from 'react';
import { View, ScrollView, Image, Pressable, Dimensions, Alert, Text } from 'react-native';
import { IconOutline, IconFill } from "@ant-design/icons-react-native";
import { Carousel } from '@ant-design/react-native'

import { STATIC_URL } from  '~/env'
import { styles } from '~/styles/styles'
import { useAppContext } from '~/context/AppContext'
import { ProfilePicture } from '~/components/ProfilePicture'

const screenWidth = Dimensions.get('screen').width;

export const Feed = props => {

    let { feed } = useAppContext()


    return (
        <ScrollView
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            style={{ backgroundColor: 'white' }}
        >
            {feed.map((u, j) =>
                <View key={j} style={{ flex: 1, paddingTop: 40, paddingBottom: 20 }} >

                    <Carousel key={j} style={{ width: '100%', height: screenWidth / 1.4 }}>
                        {u._fotos.slice(0, 6).map((f, i) =>
                            <View style={[styles.fotoWrap]} key={i}>
                                <Image source={{ uri: `${STATIC_URL}/${f.pathname}` }} resizeMode="cover" style={[styles.fotoImage]} />
                            </View>
                        )}
                    </Carousel>

                    <View style={[styles.fotoAuthor, { gap: 5 }]}>
                        <Pressable
                            style={{ flexGrow: 1 }}
                            onPress={() => props.navigation.navigate(
                                'UserFeed',
                                { user: { _id: u._id, firstname: u.firstname, lastname: u.lastname, profilepic: u.profilepic} }
                            )}
                        >
                            <View style={[styles.fotoAuthorPressable, {}]}>
                                <ProfilePicture
                                    profilepic={u.profilepic}
                                    style={[styles.feedProfilePic]}
                                />
                                <View
                                    style={{ display: 'flex', flexGrow: 1 }}
                                >
                                    <Text style={[styles.fw700]}>{u.username}</Text>
                                </View>
                            </View>
                        </Pressable>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 0, width: 35 }}>
                            <Text style={[styles.fs16, styles.fw500]} >10</Text>
                            <IconFill name="star" size={28} style={[styles.fcGold]} />
                        </View>
                        <Pressable
                            style={[styles.fotoAuthorOption]}
                            onPress={() => props.navigation.navigate(
                                'ChatRoom',
                                { user: { id: u._id, firstname: u.firstname, lastname: u.lastname, username: u.username, profilepic: u.profilepic } }
                            )}
                        >
                            <IconOutline name='message' style={[styles.fcDarkGrey]} size={28} />
                        </Pressable>
                    </View>
                </View>
            )}
        </ScrollView>

    );
}