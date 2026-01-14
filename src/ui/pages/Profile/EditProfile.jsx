import React, { useState } from 'react';
import { useEffect } from 'react';
import { View, ScrollView } from 'react-native';
import { Entypo } from '@expo/vector-icons';
import { useFormik } from 'formik'
import * as Yup from 'yup';


import { styles, colors } from '~/styles/styles'
import {
    useImagePicker,
    uploadProfilePic,
    useUpdateUser,
} from '~/hooks/hooks'

import { useAppContext } from '~/context/AppContext'
import { ProfilePicture } from '~/components/ProfilePicture'
import { FCButton } from '~/components/FCButton'
import { ValueDisplay } from '~/components/ValueDisplay'
import { Loader } from '~/components/Loader'
import { Overlay } from '~/components/Overlay'
import { softwareList } from '~/dataMock'




const validationSchema = Yup.object().shape({
    firstname: Yup.string().required('Required'),
    lastname: Yup.string().required('Required'),
    email: Yup.string().required('Required'),
    username: Yup.string().required('Required'),
    password: Yup.string().required('Required'),
    confirmPassword: Yup.string().optional().oneOf([Yup.ref("password"), null], "Passwords must match").required('Required'),

    gender: Yup.string(),
    country: Yup.string(),
    city: Yup.string(),
    description: Yup.string(),
    edit_soft: Yup.array().of(Yup.string()),
    cameras: Yup.array().of(Yup.string()),
    lenses: Yup.array().of(Yup.string()),
});


export const EditProfile = props => {

    const { authedUser, setUser } = useAppContext()
    const [image, setImage] = useState(null);

    const fieldMapping = {
        "firstname": { label: "Firstname", inputField: "InputEdit" },
        "lastname": { label: "Lastname", inputField: "InputEdit" },
        "email": { label: "Email", inputField: "EmailEdit" },
        "username": { label: "Username", inputField: "InputEdit" },
        "password": { label: "Password", inputField: "PasswordEdit" },

        "gender": { label: "Gender", inputField: "GenderEdit" },
        "country": { label: "Country", inputField: "CountryEdit" },
        "city": { label: "City", inputField: "InputEdit" },
        "description": { label: "Description", inputField: "TextAreaEdit" },
        "edit_soft": { label: "Editing software", inputField: "MultiValueEdit", options: softwareList },
        "cameras": { label: "Cameras", inputField: "MultiValueEdit", options: [] },
        "lenses": { label: "Lenses", inputField: "MultiValueEdit", options: [] },
    }

    const { _fotos, ...profile } = authedUser

    const formik = useFormik({
        initialValues: profile,
        validationSchema,
        onSubmit: async (values, actions) => { },
    });

    const update = async (field, value) => {

        if (field === 'email') {
            const res = await useCheckEmailDuplicate(value)
            if (res.data.emailFound.status == 400) {
                formik.setErrors({ ...formik.errors, email:'Email address already exist.' });
                return;
            } 
        }

        formik.setFieldValue(field, value)
        const user = await useUpdateUser(authedUser._id, field, value)
        if (user) {
            setUser(user)
            setImage(null)
        }

    }

    const uploadImage = async () => {

        const newPicName = await uploadProfilePic(image, `${authedUser.username}`)
        if (newPicName) {
            update('profilepic', newPicName)
        }

    };

    useEffect(() => {
        if (image) {
            uploadImage()
        }
    }, [image])

    return (
        <ScrollView
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            style={[styles.bgWhite, { padding: 20 }]}
        >

            {
                image && <Overlay
                    overlayStyle={[styles.bgWhite, { justifyContent: 'center', alignItems: 'center' }]}
                >
                    <ProfilePicture localPath={image.assets[0].uri} />
                    <Loader loaderStyle={styles.fs36} />
                </Overlay>
            }
            <View style={[{ alignItems: 'center', flexDirection: 'column', gap: 20 }]}>

                <ProfilePicture style={[styles.userFeedProfilePic, { width: 80, height: 80, marginTop: 10 }]} />

                <View style={{ width: '100%' }}>
                    <FCButton
                        label="Upload new profile picture"
                        icon={<Entypo name="image" size={22} color={colors.white} />}
                        labelStyle={[styles.fs14]}
                        iconSize={18}
                        onPress={() => useImagePicker(setImage)}
                    />
                </View>

            </View>

            <View style={{ width: '100%', marginTop: 30 }}>

                {Object.entries(fieldMapping).map(
                    ([key, value], i) => <ValueDisplay
                        isEditMode
                        key={i}
                        label={value.label}
                        field={key}
                        value={formik.values[key]}
                        onPress={() => props.navigation.navigate(
                            'ValueEditor',
                            {
                                type: value.inputField,
                                backPage: 'EditProfile',
                                data: { key, value },
                                options: value.options,
                                inititalValue: authedUser[key],
                                value: formik.values[key],
                                // onChange: v => {console.log('onChange - - ', v);},
                                onSave: v => update(key, v)
                            }
                        )}
                    />
                )}

            </View>
            <View style={{ height: 100 }} />
        </ScrollView>
    );

}