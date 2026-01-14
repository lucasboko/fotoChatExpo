import React, { useContext, useState, useEffect } from 'react';
import { ScrollView, View, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { IconOutline } from "@ant-design/icons-react-native";

import { styles, colors } from '~/styles/styles'
import { FCButton } from '~/components/FCButton'
import { FCInput } from '~/components/FCInput'


export const PasswordEdit = props => {


    const { save } = props


    const [pwd, setPwd] = useState(undefined)
    const [sPwd, setSPwd] = useState(true);

    const [cPwd, setCPwd] = useState(undefined)
    const [scPwd, setSCPwd] = useState(true);

    const passwordHasChanged = Boolean(pwd);
    const cPasswordHasChanged = Boolean(cPwd);
    

    return (
        <ScrollView
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            style={[styles.bgWhite]}
        >
            <View style={[styles.wrapper]}>

                <FCInput
                    onChangeText={v => setPwd(v)}
                    value={pwd}
                    label="Password"
                    secureTextEntry={sPwd}
                    suffix={
                        <IconOutline
                            name={sPwd ? 'eye-invisible' : 'eye'}
                            size={20}
                            color={sPwd ? '#aaa' : '#555'}
                            onPress={() => setSPwd(!sPwd)}
                        />
                    }
                />

                <FCInput
                    onChangeText={v => setCPwd(v)}
                    value={cPwd}
                    label="Confirm Password"
                    secureTextEntry={scPwd}
                    suffix={
                        <IconOutline
                            name={scPwd ? 'eye-invisible' : 'eye'}
                            size={20}
                            color={scPwd ? '#aaa' : '#555'}
                            onPress={() => setSCPwd(!scPwd)}
                        />
                    }
                />

                <FCButton
                    label="SAVE"
                    onPress={() => save()}
                />

            </View>
        </ScrollView>
    )

}