import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { Feed } from './Feed';

const Stack = createNativeStackNavigator();

export const FeedNavigation = () => {

    return (
        <Stack.Navigator>
            <Stack.Screen
                name="Feed"
                component={Feed}
                options={{ title: 'Feed', headerShown: true }}
            />
            {/* <Stack.Screen
                name="UserFeed"
                component={UserFeed}
                options={({ route, navigation }) => ({
                    title: 'User Feed',
                    headerShown: true,
                    headerLeft: () => <BackButton data={{ user: route.params.user, navigation }} />,
                    headerTitle: ''
                  })}
            /> */}
        </Stack.Navigator>
    );
}