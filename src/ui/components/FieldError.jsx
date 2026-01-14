import React from 'react';
import { Text, View } from 'react-native';

import { styles } from '~/styles/styles'

export const FieldError = props => {

    return <>
        {
            props.errors &&
            <View style={[{ marginBottom: 15 }]}>
                <Text style={[styles.fcRed, styles.fs16]}>{props.errors}</Text>
            </View>
        }
    </>
};