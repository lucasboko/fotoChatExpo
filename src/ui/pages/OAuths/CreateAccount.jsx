import { useState } from 'react';
import { Text } from 'react-native'
import { IconOutline } from "@ant-design/icons-react-native";
import { useFormik } from 'formik';
import * as Yup from 'yup';

import { styles } from '~/styles/styles'
import { useRegister, useCheckEmailDuplicate } from '~/hooks/hooks'
import { FCInput } from '~/components/FCInput'
import { FCCheckBox } from '~/components/FCCheckBox'
import { FCButton } from '~/components/FCButton'


const firstFormSchema = Yup.object().shape({
    firstname: Yup.string().min(2, 'Password must be at least 2 characters').required('Required'),
    lastname: Yup.string().min(2, 'Password must be at least 2 characters').required('Required'),
    email: Yup.string().email('Invalid email').required('Required'),
});

const secondFormSchema = Yup.object().shape({
    username: Yup.string().min(2, 'Password must be at least 2 characters').required('Required'),
    password: Yup.string().min(8, 'Password must be at least 8 characters').required('Required'),
    confirmPassword: Yup.string().optional().oneOf([Yup.ref("password"), null], "Passwords must match").required('Required'),
    hasAgreed: Yup.bool().oneOf([true], 'Accept the terms and conditions').required('Required')
});


export const CreateAccount = props => {

    const { setAuthMode } = props

    const [securedPwd, setSecuredPwd] = useState(true);
    const [isNext, setNext] = useState(false)

    const firstFormik = useFormik({
        initialValues: {
            firstname: '',
            lastname: '',
            email: '',
        },
        validationSchema: firstFormSchema,
        onSubmit: async (values, actions) => {

            actions.setSubmitting(true)
            const res = await useCheckEmailDuplicate(values.email)
            if (res.data.emailFound.status == 400) {
                actions.setErrors(res.data.emailFound)
            } else {
                setNext(true)
            }
        },
    });

    const secondFormik = useFormik({
        initialValues: {
            username: '',
            password: '',
            confirmPassword: '',
            hasAgreed: false
        },
        validationSchema: secondFormSchema,
        onSubmit: async (values, actions) => {

            actions.setSubmitting(true)
            const res = await useRegister({ ...firstFormik.values, ...secondFormik.values })
            if (res.data.register.status == 400) {
                actions.setErrors(res.data.register)
            } else {
                setAuthMode('AccountCreated')
            }
        },
    });

    const showError =
        (formikForm, field) => formikForm.touched[field]
            ? formikForm.errors[field]
            : undefined


    return <>
        <Text style={[styles.fs18, styles.fw500, { marginBottom: 30 }]}>Register an account</Text>

        {
            !isNext
                ? <>

                    <FCInput
                        onChangeText={firstFormik.handleChange('firstname')}
                        value={firstFormik.values.firstname}
                        error={showError(firstFormik, 'firstname')}
                        label="Firstname"
                    />

                    <FCInput
                        onChangeText={firstFormik.handleChange('lastname')}
                        value={firstFormik.values.lastname}
                        error={showError(firstFormik, 'lastname')}
                        label="Lastname"
                    />

                    <FCInput
                        onChangeText={firstFormik.handleChange('email')}
                        error={showError(firstFormik, 'email')}
                        value={firstFormik.values.email}
                        label="Email"
                        keyboardType='email-address'
                        autoCapitalize="none"
                    />

                    <FCButton
                        label="CONTINUE"
                        isLoading={firstFormik.isSubmitting}
                        onPress={firstFormik.handleSubmit}
                    />

                </>
                : <>
                    <FCInput
                        onChangeText={secondFormik.handleChange('username')}
                        value={secondFormik.values.username}
                        error={showError(secondFormik, 'username')}
                        label="Username"
                        autoCapitalize="none"
                    />


                    <FCInput
                        onChangeText={secondFormik.handleChange('password')}
                        value={secondFormik.values.password}
                        error={showError(secondFormik, 'password')}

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

                    <FCInput
                        onChangeText={secondFormik.handleChange('confirmPassword')}
                        value={secondFormik.values.confirmPassword}
                        error={showError(secondFormik, 'confirmPassword')}
                        label="Confirm Password"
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

                    <FCCheckBox
                        onChange={() => secondFormik.setFieldValue('hasAgreed', !secondFormik.values.hasAgreed)}
                        checked={secondFormik.values.hasAgreed}
                        error={showError(secondFormik, 'hasAgreed')}
                        label='Terms and conditions'
                    />

                    <FCButton
                        label="CREATE ACCOUNT"
                        isLoading={secondFormik.isSubmitting}
                        buttonStyle={{ marginTop: 10 }}
                        onPress={
                            !secondFormik.isSubmitting
                                ? secondFormik.handleSubmit
                                : null
                        }
                    />

                    <FCButton
                        isLink
                        label="BACK"
                        buttonStyle={[styles.bgWhite]}
                        labelStyle={[styles.fcBlack]}
                        onPress={
                            (!secondFormik.isSubmitting)
                                ? () => setNext(false)
                                : null
                        }
                    />

                </>
        }




        <FCButton
            isLink
            label="CANCEL"
            buttonStyle={[styles.bgWhite]}
            labelStyle={[styles.fcBlack]}
            onPress={
                (!firstFormik.isSubmitting && !secondFormik.isSubmitting)
                    ? () => setAuthMode('SplashScreen')
                    : null
            }
        />


    </>
};