import React from 'react';
import { Text, View } from 'react-native';
import { IconOutline } from "@ant-design/icons-react-native";

import { styles } from '~/styles/styles'

export const Logo = props => {

    return (
        <View style={[{alignItems: 'center'},{...props.style}]}>
            <IconOutline name='camera' size={30} />
            <Text style={[styles.fs22]}>FotoChat</Text>
        </View>
    )

};