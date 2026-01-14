import React, { useContext, useState, useEffect } from 'react';
import { ScrollView, View, Alert, Text } from 'react-native';
import { IconOutline } from "@ant-design/icons-react-native";
import { Pressable } from 'react-native';


import { styles, colors } from '~/styles/styles'
import { FCButton } from '~/components/FCButton'
import { FCInput } from '~/components/FCInput'
import { usePreventExit } from '~/hooks/hooks'

export const MultiValueEdit = props => {


    const { data, save, inititalValue, options, error, onChange } = props
    
    const [state, setState] = useState({
        items: options || [],
        selectedItems: inititalValue || [],
        search: null
    })

    usePreventExit(state.selectedItems, inititalValue)

    useEffect(() => {

        let filtered_items = state.search
            ? options.filter(es => es.includes(state.search))
            : options

        setState({ ...state, items: filtered_items })

    }, [state.search])


    const isSelected = es => Boolean(state.selectedItems.find(ss => ss === es))

    const updateList = es => {

        let new_list = state.selectedItems

        if (isSelected(es)) {
            new_list = new_list.filter(ss => ss !== es)
        } else {
            new_list.push(es)
        }

        onChange(new_list) 
        setState({ ...state, selectedItems: new_list })

    }

    const addEntry = e => {
        
        let new_list = state.selectedItems
        new_list.push(e)
        let opts = options
        opts.push(e)

        setState({ 
            ...state, 
            selectedItems: new_list,
            items: opts,
            search: null
         })
    }

    const removeEntry = e => {
        let new_list = state.selectedItems
        new_list = new_list.filter(ss => ss !== e)
        setState({ 
            ...state, 
            selectedItems: new_list,
         })
    }

    
    return <View style={[styles.wrapper, { alignItems: 'center' }]}>

        <View style={[
            styles.bgWhite,
            {
                width: '100%',
                borderRadius: 3,
                padding: 5,
                paddingLeft: 0,
                paddingRight: 15,
                paddingBottom: 10,
                marginBottom: 10,
                marginTop: 10
            }
        ]}>
            <Text style={[styles.fcDarkGrey]}>{data.value.label}</Text>
            <View style={{ width: '100%', marginTop: 5, flexDirection: 'row', gap: 10, flexWrap: 'wrap' }}>
                {
                    state.selectedItems.map(
                        (ss, i) => <View key={i}
                            style={[
                                styles.bgWhite,
                                {
                                    flexDirection: 'row',
                                    gap: 5,
                                    borderColor: colors.gold,
                                    borderWidth: 1,
                                    borderRadius: 3,
                                    padding: 5,
                                    paddingTop: 2,
                                    paddingBottom: 2,
                                    marginTop: 5
                                }
                            ]}>
                            <Text style={[styles.fcGold]}>{ss}</Text>
                            <IconOutline
                                name='close'
                                size={16}
                                color={colors.gold}
                                onPress={() => removeEntry(ss)}
                            />
                        </View>
                    )
                }
            </View>
        </View>

        <FCInput
            onChangeText={s => setState({...state, search: s})}
            value={state.search}
            label='Search'
            style={{ marginBottom: 0 }}
            autoCapitalize="none"
            suffix={
                <IconOutline
                    name='plus'
                    size={22}
                    color={colors.gold}
                    onPress={() => addEntry(state.search)}
                />
            }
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
                state.items.map(
                    (es, i) =>
                        <Pressable key={i} onPress={() => updateList(es)}>
                            <Text
                                style={[
                                    styles.fs16,
                                    { ...(isSelected(es) ? styles.fcGold : styles.fcBlack) },
                                    { ...(isSelected(es) ? styles.fw700 : null) },
                                    { paddingBottom: 20 }
                                ]}
                            >
                                {es}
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
                onPress={() => save(state.selectedItems)}
            />
        </View>

    </View>

}