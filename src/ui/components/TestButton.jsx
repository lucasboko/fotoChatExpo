import React from 'react';
import {
    Text,
    View,
    Pressable,
    Alert,
} from 'react-native';

import { useAppContext } from '~/context/AppContext';

export const TestButton = props => {

    const { state } = useAppContext()
    
    return (
        <Pressable
            style={{ width: 300 }}
            onPress={() => Alert.alert(`Hi, I am ${state}!`)}
        >

            <View style={
                {
                    marginBottom: 10,
                    borderRadius: 3,
                    paddingTop: 15,
                    paddingBottom: 15,
                    width: '100%',
                    justifyContent: 'center',
                    alignItems: 'center',
                    flexDirection: 'row',
                    gap: 10,
                }
            }>
                <Text > CLICK ME </Text>
            </View>

        </Pressable>
    );

}