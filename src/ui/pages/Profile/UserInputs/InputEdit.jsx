import React, { useContext, useState, useEffect } from 'react';
import { ScrollView, View } from 'react-native';

import { styles } from '~/styles/styles'
import { FCButton } from '~/components/FCButton'
import { FCInput } from '~/components/FCInput'
import { usePreventExit } from '~/hooks/hooks'

export const InputEdit = props => {


    const { data, save, inititalValue, error, onChange } = props

    const [text, setText] = useState(inititalValue)
    
    usePreventExit(text, inititalValue)

    const setValue = v => {
        onChange(v)
        setText(v)
    }
    
    return (
        <ScrollView style={[styles.bgWhite]}>
            <View style={[styles.wrapper]}>

                <FCInput
                    onChangeText={v => setValue(v)}
                    value={text}
                    label={data.value.label}
                    keyboardType={data.key === 'email' ? 'email-address' : undefined}
                    error
                />

                <FCButton
                    label="SAVE"
                    onPress={() => save(text)}
                />

            </View>
        </ScrollView>
    )

}