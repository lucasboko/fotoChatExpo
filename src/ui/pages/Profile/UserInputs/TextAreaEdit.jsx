import React, { useContext, useState, useEffect } from 'react';
import { ScrollView, View, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { styles, colors } from '~/styles/styles'
import { FCButton } from '~/components/FCButton'
import { FCTextArea } from '~/components/FCTextArea'
import { usePreventExit } from '~/hooks/hooks'


export const TextAreaEdit = props => {


    const { data, save, inititalValue, error, onChange } = props
    const [text, setText] = useState(inititalValue)

    usePreventExit(text, inititalValue)

    const setValue = v => {
        onChange(v)
        setText(v)
    }

    return <ScrollView
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        style={[styles.bgWhite]}
    >
        <View style={[styles.wrapper]}>

            <FCTextArea
                onChangeText={v => setValue(v)}
                value={text}
                label={data.value.label}
                error
            />

            <FCButton
                label="SAVE"
                onPress={() => save(text)}
            />

        </View>
    </ScrollView>

}