import React from 'react';
import {
    Text,
    TextInput,
    View,
} from 'react-native';

import { useAppContext } from '~/context/AppContext';

export const TestInput = props => {

    const { state, setState } = useAppContext()

    return <TextInput
        style={{
            color: 'black',
            width: 300,
            padding: 10,
            fontSize: 18
        }}
        onChangeText={setState}
        value={state}
    />
}