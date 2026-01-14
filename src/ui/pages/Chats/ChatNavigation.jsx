import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ChatsList } from './ChatsList'

const Stack = createNativeStackNavigator();

export const ChatNavigation = props => {

    return (
        <Stack.Navigator>
            <Stack.Screen
                name="ChatsList"
                component={ChatsList}
                options={{ title: 'Chats', headerShown: true }}
            />
        </Stack.Navigator>

    );

}