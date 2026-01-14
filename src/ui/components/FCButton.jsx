import React from 'react';
import {
    Text,
    View,
    Pressable,
} from 'react-native';
import { IconOutline } from "@ant-design/icons-react-native";

import { styles } from '~/styles/styles'
import { Loader } from '~/components/Loader'

export const FCButton = props => {

    const { onPress, isLink, buttonStyle, iconStyle, icon, width } = props

    const buttonPressAction = !isLink ? onPress : undefined

    const baseStyle =
        isLink
            ? {
                marginTop: 15,
                marginBottom: 15,
                justifyContent: 'center',
                alignItems: 'center',
            }
            : {
                marginBottom: 10,
                borderRadius: 3,
                paddingTop: 15,
                paddingBottom: 15,
                width: '100%',
                justifyContent: 'center',
                alignItems: 'center',
                flexDirection: 'row',
                gap: 10,
            }

    return (
        <Pressable
            style={{ width: width || '100%' }}
            onPress={buttonPressAction}
        >

            <View style={[
                baseStyle,
                styles.bgBlack,
                buttonStyle
            ]}
            >
                {
                    icon && (
                        typeof icon == "string"
                            ? <IconOutline
                                name={icon}
                                size={props.iconSize || 18}
                                style={[
                                    styles.fcWhite,
                                    iconStyle
                                ]}
                            />
                            : icon
                    )
                }

                {/* We want the Pressable action to be on the Label itself only 
                when the button style is a Link */}
                <Label {...props} />

            </View>

        </Pressable>
    );

}

const Label = props => {

    const { onPress, isLink, labelStyle, label, isLoading } = props

    return (
        isLink
            ? <Pressable onPress={onPress} >
                <Text style={[,
                    styles.fcWhite,
                    styles.fw600,
                    styles.fs16,
                    labelStyle
                ]}
                >
                    {label}{isLoading && <Loader />}
                </Text>
            </Pressable>
            : <Text style={[,
                styles.fcWhite,
                styles.fw500,
                styles.fs16,
                labelStyle
            ]}
            >
                {label}{isLoading && <Loader laoderStyle={{ color: '#ffffff' }} />}
            </Text>

    )
}