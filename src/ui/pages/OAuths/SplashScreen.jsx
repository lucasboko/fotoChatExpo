import React from 'react';
import { ImageBackground, View, Text } from 'react-native';

import { styles } from '~/styles/styles'
import { Logo } from '~/components/Logo'
import { FCButton } from '~/components/FCButton'

const daniela = require('../../../../assets/daniela.png');

export const SplashScreen = props => {

    return (
        <View style={styles.splashScreen}>
            <ImageBackground
                source={daniela}
                resizeMode="cover"
                style={[styles.splashImage, { padding: 20 }]}
            >

                <View style={{ flexDirection: 'column', flex: 1, width: '100%' }}>
                    <View style={{ marginTop: 100, flexGrow: 1, gap: 20 }} >
                        <Logo />
                        <Text style={[styles.fw500, styles.fs18, { textAlign: 'center' }]} >
                            {`Share your beautiful work and \n connect with talented artists like you.`}
                        </Text>
                    </View>
                    <View style={{ display: 'flex', height: 200, alignItems: 'center' }}>

                        <FCButton
                            label="LOGIN"
                            buttonStyle={[styles.bgWhite]}
                            labelStyle={[styles.fcBlack]}
                            onPress={() => props.setAuthMode('Login')}
                        />

                        <FCButton
                            label="CREATE ACCOUNT"
                            labelStyle={[styles.fcWhite]}
                            onPress={() => props.setAuthMode('CreateAccount')}
                        />

                    </View>
                </View>

            </ImageBackground>
        </View>
    )
};