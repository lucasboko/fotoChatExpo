import React, { useContext, useState, useEffect } from 'react';
import { ScrollView, View } from 'react-native';

import { styles } from '~/styles/styles'
import { FCButton } from '~/components/FCButton'
import { FCInput } from '~/components/FCInput'
import { usePreventExit, useCheckEmailDuplicate } from '~/hooks/hooks'

export const EmailEdit = props => {


    const { data, save, inititalValue, error, onChange } = props

    const [email, setText] = useState(inititalValue)
    
    usePreventExit(email, inititalValue)

    const setValue = v => {
        onChange(v)
        setText(v)
    }
    
    return (
        <ScrollView style={[styles.bgWhite]}>
            <View style={[styles.wrapper]}>

                <FCInput
                    onChangeText={v => setValue(v)}
                    value={email}
                    label={data.value.label}
                    keyboardType='email-address'
                    error={error}
                />

                <FCButton
                    label="SAVE"
                    onPress={() => save(text)}
                />

            </View>
        </ScrollView>
    )

}