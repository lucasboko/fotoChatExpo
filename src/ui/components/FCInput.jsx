import React from 'react';
import {
    Text,
    TextInput,
    View,
} from 'react-native';

import { styles } from '~/styles/styles'

export const FCInput = props => {

    const {
        prefix,
        suffix,
        label,
        error,
        style,
        ...inputProps
    } = props;

    return <View
        style={[styles.inputWrapper, { ...props.style }]}
    >
        <View style={[{ flexDirection: 'row' }]}>
            {prefix && <View style={styles.inputPrefix}>{prefix}</View>}
            <View style={styles.inputMain(prefix, suffix)} >
                {label && <Text style={styles.inputLabel}>{label}</Text>}
                <TextInput
                    style={[styles.inputField]}
                    {...inputProps}
                    secureTextEntry={props.secureTextEntry || false}
                />
                {error && <Text style={styles.inputError}>{error}</Text>}
            </View>
            {suffix && <View style={styles.inputSuffix}>{suffix}</View>}

        </View>

    </View>
}