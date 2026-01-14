import { useState } from 'react';
import { Text, Pressable } from 'react-native';
import { IconOutline } from "@ant-design/icons-react-native";
import { useFormik } from 'formik';
import * as Yup from 'yup';

import { styles } from '~/styles/styles'
import { useAppContext } from '~/context/AppContext'
import { useAuthentication, useSetSecureAuth } from '~/hooks/hooks'
import { FCInput } from '~/components/FCInput'
import { FCButton } from '~/components/FCButton'

const validationSchema = Yup.object().shape({
    email: Yup.string().email('Invalid email').required('Required'),
    password: Yup.string().min(8, 'Password must be at least 8 characters').required('Required'),
});

export const Login = props => {

    const { setUser } = useAppContext();
    const [securedPwd, setSecuredPwd] = useState(true);


    const formik = useFormik({
        initialValues: { email: '', password: '' },
        validationSchema,
        onSubmit: async (values, actions) => {

            actions.setSubmitting(true)

            const res = await useAuthentication({ ...values })

            if (res.data.login.status == 400) {
                actions.setErrors(res.data.login)
            } else {
                const user = res.data.login
                await useSetSecureAuth('logged_in_user', JSON.stringify(user));

                setUser(user)

            }
        },
    });

    const showError =
        field => formik.touched[field]
            ? formik.errors[field]
            : undefined


    return <>
        <Text style={[styles.fs18, styles.fw500, { marginBottom: 30 }]}>Login</Text>

        <FCInput
            onChangeText={formik.handleChange('email')}
            error={showError('email')}
            value={formik.values.email}
            label="Email"
            keyboardType='email-address'
            autoCapitalize="none"
        />

        <FCInput
            onChangeText={formik.handleChange('password')}
            error={showError('password')}
            value={formik.values.password}
            label="Password"
            secureTextEntry={securedPwd}
            suffix={
                <IconOutline
                    name={securedPwd ? 'eye-invisible' : 'eye'}
                    size={20}
                    color={securedPwd ? '#aaa' : '#555'}
                    onPress={() => setSecuredPwd(!securedPwd)}
                />
            }
        />

        <FCButton
            label="LOGIN"
            isLoading={formik.isSubmitting}
            onPress={
                !formik.isSubmitting
                    ? formik.handleSubmit
                    : null
            }
        />

        <FCButton
            isLink
            label="Forgot Password"
            buttonStyle={[styles.bgWhite, { marginBottom: 100 }]}
            labelStyle={[styles.fcBlack]}
            onPress={
                !formik.isSubmitting
                    ? () => props.setAuthMode('ForgotPassword')
                    : null
            }
        />

        <Text style={[styles.fs18,]}>
            Don't have an account yet?
        </Text>

        <FCButton
            isLink
            label="SIGN UP"
            buttonStyle={[styles.bgWhite, { marginTop: 10 }]}
            labelStyle={[styles.fcGold]}
            onPress={
                !formik.isSubmitting
                    ? () => props.setAuthMode('CreateAccount')
                    : null
            }
        />

        {/* <FCButton
            isLink
            label="CANCEL"
            buttonStyle={[styles.bgWhite]}
            labelStyle={[styles.fcBlack]}
            onPress={
                !formik.isSubmitting
                    ? () => props.setAuthMode('SplashScreen')
                    : null
            }
        /> */}
    </>
};