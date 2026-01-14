import React, { useContext, useState, useEffect } from 'react';
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native';

import { styles } from '~/styles/styles'
import { useAppContext } from '~/context/AppContext'

import * as Editors from './UserInputs';

export const ValueEditor = props => {

    const navigation = useNavigation();
    const { authedUser } = useAppContext()

    const { type, data, onSave, inititalValue, value, options, onChange, error, backPage } = props.route.params
    
    const [val, setVal] = useState(null)
    
    const save = v => {

        onSave(v);

        if(backPage) {
            navigation.navigate(backPage, { user: authedUser, isSave : true })
        } else {
            navigation.goBack()
        }
        
    }

    const change = v => {
        if(onChange) { onChange(v) }
        setVal(v)
    }

    const EditorType = Editors[type]
    
    return (
        <View style={[styles.bgWhite, { height: '100%', paddingRight: 20, paddingLeft: 20, margin: 0}]}>
            <EditorType
                data={data}
                save={save}
                options={options}
                error={error}
                onChange={change}
                inititalValue={inititalValue}
            />
        </View>
    )

}