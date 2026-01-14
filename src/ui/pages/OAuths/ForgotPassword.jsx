import React, { useState } from 'react';

import { styles } from '~/styles/styles'
import { FCInput } from '~/components/FCInput'
import { FCButton } from '~/components/FCButton'

export const ForgotPassword = props => {

    const [email, setEmail] = useState('');

    return <>
        <FCInput
            onChangeText={setEmail}
            value={email}
            label="Email"
            keyboardType='email-address'
        />
        
        <FCButton
            label="SEND PASSWORD RESET EMAIL"
            onPress={() => { }}
        />

        <FCButton
            label="LOGIN"
            buttonStyle={[styles.bgWhite]}
            labelStyle={[styles.fcBlack]}
            onPress={() => props.setAuthMode('Login')}
        />

        <FCButton
            label="CANCEL"
            buttonStyle={[styles.bgWhite]}
            labelStyle={[styles.fcBlack]}
            onPress={() => props.setAuthMode('SplashScreen')}
        />

    </>
};