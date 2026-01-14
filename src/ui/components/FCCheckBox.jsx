import React from 'react';
import { Pressable, View, Text } from 'react-native';
import { IconOutline } from "@ant-design/icons-react-native";

import { styles } from '~/styles/styles'

export const FCCheckBox = props => {

    const { onChange, checked, label, error } = props;
    return (
        <Pressable onPress={onChange}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10, marginBottom: 10 }} >
                <View style={styles.checkBox} >
                    {checked && <IconOutline name='check' />}
                </View>
                {label && <Text style={[styles.fs18, { paddingLeft: 10}]}>{label}</Text>}
            </View>
            {error && <Text style={styles.inputError}>{error}</Text>}
        </Pressable>
    )
}