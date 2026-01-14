import React, { useContext, useState, useEffect } from 'react';
import { ScrollView, View, Alert, Text } from 'react-native';
import { Pressable } from 'react-native';

import { styles } from '~/styles/styles'

import { countriesList } from '~/dataMock'
import { FCButton } from '~/components/FCButton'
import { FCInput } from '~/components/FCInput'
import { usePreventExit } from '~/hooks/hooks'

export const CountryEdit = props => {

    const { save, inititalValue, error, onChange } = props

    const [countries, setCountries] = useState(countriesList)
    const [selectedCountry, setSelectedCountry] = useState(inititalValue)
    const [search, setSearch] = useState(undefined)

    usePreventExit(selectedCountry, inititalValue)

    const isSelected = c => selectedCountry == c

    useEffect(() => {
        let filtered_countries = search
            ? countriesList.filter(c => c.name.includes(search))
            : countriesList

        setCountries(filtered_countries)
    }, [search])

    const setValue = v => {
        onChange(v)
        setSelectedCountry(v)
    }

    return (<View style={[styles.wrapper, { alignItems: 'center' }]}>

        <FCInput
            onChangeText={v => setSearch(v)}
            value={search}
            label='Search country'
            style={{ marginBottom: 0 }}
            error
        />

        <ScrollView
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            style={[
                styles.bgWhite,
                {
                    flexGrow: 1,
                    marginBottom: 220,
                    width: '100%'
                }
            ]}
        >
            {
                countries.map(
                    c =>
                        <Pressable onPress={() => setValue(c.name)}>
                            <Text
                                style={[
                                    styles.fs16,
                                    { ...(isSelected(c.name) ? styles.fcGold : styles.fcBlack) },
                                    { ...(isSelected(c.name) ? styles.fw700 : null) },
                                    {
                                        paddingBottom: 20,
                                    }
                                ]}
                            >
                                {c.name}
                            </Text>
                        </Pressable>
                )
            }
        </ScrollView>

        <View style={[
            styles.bgWhite, ,
            { minHeight: 200, position: 'absolute', bottom: 20, width: '100%' }
        ]}>
            <FCButton
                label="SAVE"
                onPress={() => save(selectedCountry)}
            />
        </View>

    </View>
    )

}