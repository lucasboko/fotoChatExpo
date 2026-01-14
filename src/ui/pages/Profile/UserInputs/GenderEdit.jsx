import React, { useState } from 'react';
import { ScrollView, View, Text } from 'react-native';
import { Pressable } from 'react-native';

import { styles } from '~/styles/styles'
import { FCButton } from '~/components/FCButton'
import { usePreventExit } from '~/hooks/hooks'

export const GenderEdit = props => {

    const { save, inititalValue, error, onChange } = props
    const [gender, setGender] = useState(inititalValue)

    usePreventExit(gender, inititalValue)

    const isSelected = c => gender == c

    const setValue = v => {
        onChange(v)
        setGender(v)
    }

    return <ScrollView
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        style={[styles.bgWhite]}
    >
        <View style={[styles.wrapper]}>

            {
                ['Man', 'Woman'].map(
                    g =>
                        <Pressable onPress={() => setValue(g)}>
                            <Text
                                style={[
                                    styles.fs16,
                                    { ...(isSelected(g) ? styles.fcGold : styles.fcBlack) },
                                    { ...(isSelected(g) ? styles.fw700 : null) },
                                    {
                                        paddingBottom: 10,
                                    }
                                ]}
                            >
                                {g}
                            </Text>
                        </Pressable>
                )
            }

            <FCButton
                label="SAVE"
                onPress={() => save(gender)}
            />

        </View>
    </ScrollView>

}