import React, { useEffect, useState } from 'react';
import {
    Text,
    View,
    Pressable,
    Image,
    Share,
    Dimensions,
    Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { IconOutline, IconFill } from "@ant-design/icons-react-native";
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { styles } from '~/styles/styles'

export const FeedImage = props => {

    const navigation = useNavigation()

    const { source, onPress, isEditMode, likes } = props

    const [f_height, setHeight] = useState(null)

    const f_width = Dimensions.get('screen').width - 20

    useEffect(() => {
        Image.getSize(source, (width, height) => {
            setHeight(f_width / width * height)
        })
    }, [])


    const onShare = async () => {
        try {
            const result = await Share.share({
                message:
                    'React Native | A framework for building native apps using React',
            });
            if (result.action === Share.sharedAction) {
                if (result.activityType) {
                    // shared with activity type of result.activityType
                } else {
                    // shared
                }
            } else if (result.action === Share.dismissedAction) {
                // dismissed
            }
        } catch (error) {
            Alert.alert(error.message);
        }
    };


    return (
        <View style={{ flex: 1, width: '100%' }}>
            <View
                style={[{
                    width: f_width,
                    height: f_height,
                    justifyContent: 'center',
                }]}
            >
                <Pressable onPress={onPress}>
                    <View>
                        <Image
                            source={{ uri: source }}
                            resizeMode="contain"
                            style={{
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: f_width,
                                height: f_height,
                                borderRadius: 3,
                            }}
                        />
                    </View>
                </Pressable>

            </View >

            {
                !isEditMode &&
                <View style={{ flexDirection: 'row', flex: 1, margin: 10, gap: 20 }}>
                    <View style={{ flexDirection: 'row', gap: 10 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                            {
                                likes
                                    ? <IconFill name="star" size={22} style={[styles.fcGold]} />
                                    : <IconOutline name="star" size={25} />
                            }
                            {likes && <Text style={[styles.fs18, styles.fw500]} >{likes}</Text>}
                        </View>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                            <IconOutline
                                name="share-alt"
                                size={26}
                                onPress={onShare}
                            />
                        </View>

                    </View>
                    <View style={{ flexGrow: 1, justifyContent: 'center', alignItems: 'flex-end' }}>
                        <Pressable onPress={() => navigation.navigate('Comments', {})}>
                            <Text style={[styles.fs16, styles.fw500]}>10 <MaterialCommunityIcons name="comment-multiple-outline" size={22} color="black" /></Text>
                        </Pressable>
                    </View>
                </View>
            }
        </View>
    )
}