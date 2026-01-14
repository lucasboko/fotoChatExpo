import React from 'react';
import {
    Text,
    View,
} from 'react-native';
import { IconOutline } from "@ant-design/icons-react-native";

import { styles } from '~/styles/styles'
import { FCButton } from '~/components/FCButton'

export const AccountCreated = props => {

    return <>

        <View style={{ width: '100%', gap: 40, alignItems: 'center' }} >
            <IconOutline name='check-circle' style={[styles.fcBlack, { fontSize: '30px' }]} />
            <Text style={[styles.fs22, styles.fw700]} >CONGRATULATIONS</Text>
            <Text style={[styles.fs18, styles.fw500]} >Your account is created</Text>

            <Text style={[styles.fs18, styles.fcGold, { textAlign: 'center' }]} >
                {`Please check you email \n to verify  your email address.`}
            </Text>

            <FCButton
                label="GOT IT!"
                onPress={() => props.setAuthMode('Login')}
            />
        </View>

    </>
};