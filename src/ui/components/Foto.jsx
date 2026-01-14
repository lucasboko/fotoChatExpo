import React, { useEffect, useState } from 'react';
import {
    View, Text, ScrollView, Pressable
} from 'react-native';
import { useFormik } from 'formik';
import { useNavigation } from '@react-navigation/native';
import * as Yup from 'yup';
import Octicons from '@expo/vector-icons/Octicons';
import { MaterialIcons } from '@expo/vector-icons';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Ionicons } from '@expo/vector-icons';
import { Feather } from '@expo/vector-icons';


import { STATIC_URL } from '~/env'
import { useAppContext } from '~/context/AppContext'
import { useUploadFoto, useAddFoto, useUpdateFoto } from '~/hooks/hooks'
import { styles, colors } from '~/styles/styles'
import { FCButton } from '~/components/FCButton'
import { ValueDisplay } from '~/components/ValueDisplay'
import { Value } from '~/components/Value'
import { FeedImage } from '~/pages/Feed/FeedImage'


const validationSchema = Yup.object().shape({
    pathname: Yup.string().required(),
    camera: Yup.string().required('Required'),
    lense: Yup.string().required('Required'),
    country: Yup.string(),
    city: Yup.string(),
    description: Yup.string(),
    edit_soft: Yup.array().of(Yup.string()),
    tags: Yup.array().of(Yup.string()),
    filter: Yup.string(),
    strobe: Yup.array().of(Yup.string()),
    modifier: Yup.array().of(Yup.string()),
});


export const Foto = props => {

    const navigation = useNavigation()

    const { authedUser } = useAppContext()
    const {
        isEditMode, foto, isNewFoto, selectedImage,
        onCancel, onSave, onLoading, onSuccess, backPage
    } = props;

    const [editMode, setEdit] = useState(isEditMode)

    const fieldMapping = {
        "camera": { label: "Camera", fieldType: "InputEdit" },
        "lense": { label: "Lense", fieldType: "InputEdit" },

        "description": { label: "Description", fieldType: "TextAreaEdit" },
        "country": { label: "Country", fieldType: "CountryEdit" },
        "city": { label: "City", fieldType: "InputEdit" },

        "edit_soft": { label: "Editing software", fieldType: "MultiValueEdit" },
        "tags": { label: "Tags", fieldType: "MultiValueEdit" },

        "strobe": { label: "Strobe", fieldType: "MultiValueEdit" },
        "modifier": { label: "Modifier", fieldType: "MultiValueEdit" },
    }

    const formik = useFormik({
        initialValues: {
            pathname: null,
            camera: null,
            lense: null,
            country: null,
            city: null,
            description: null,
            edit_soft: [],
            tags: [],
            filter: null,
            strobe: [],
            modifier: []
        },
        validationSchema,
        onSubmit: async (values, actions) => {

            onLoading(true)
            // await sleep(5000)
            const filename = await useUploadFoto(selectedImage, 400)
            if (foto) {
                const res = await useAddFoto({
                    ...values,
                    pathname: filename,
                    _user: authedUser._id
                })

            }
            onLoading(false)
            if (res) {
                setEdit(false)
                onSuccess(res)
            }

        },
    });

    const cancel = () => {
        if (onCancel) {
            onCancel()
        } else {
            setEdit(false)
        }
    }

    const deleteFoto = () => {

    }

    const update = async (field, value) => {
        const foto = await useUpdateFoto(foto._id, field, value)
        if (foto) {
            const { _id, _user, ...data } = foto
            formik.setFieldValue(field, value)
        }
    }

    const save = (key, v) => {

        if (onSave) {
            onSave();
        } else {
            if (foto._id) {
                update(key, v)
            } else {
                formik.setFieldValue(key, v)
            }
        }

    }

    useEffect(() => {
        if (formik) formik.setValues(foto)
    }, [foto])

    // console.log('formik.errors - -  - ', formik.errors)
    const imageSource = isNewFoto ? foto.pathname : `${STATIC_URL}/${formik.values.pathname}`
    const specStyles = {
        flex: 1,
        gap: 10,
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 5,
        padding: 10,
        paddingLeft: 15,
        paddingRight: 15,
        backgroundColor: colors.brightGrey
    }

    const showEdit = !editMode && !isNewFoto && foto._user._id === authedUser._id

    return (
        <ScrollView
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            style={[
                styles.bgWhite,
                { flexGrow: 1, width: '100%' }
            ]}>

            {
                formik.values.pathname
                    ? <>
                        <FeedImage source={imageSource} isEditMode={editMode || isNewFoto} showComments={true} />

                        {
                            (!editMode && !isNewFoto) &&
                            <View style={{ padding: 10, flexDirection: 'column', gap: 30, borderTopWidth: 1, borderColor: colors.brightGrey }}>

                                <View style={[{ flexDirection: 'row', alignSelf: 'flex-start', backgroundColor: 'white', gap: 10, alignItems: 'center' }]}>
                                    <Feather name="map-pin" size={16} color={colors.gold} />
                                    <Text style={[styles.fs16, styles.fcGold, styles.fw500]}>{`${formik.values.city}, ${formik.values.country}`}</Text>
                                </View>

                                <View style={{ flex: 1, gap: 10 }}>
                                    <View style={[specStyles, { alignSelf: 'flex-start', }]}>
                                        <Feather name="camera" size={18} color={colors.black} />
                                        <Text style={[styles.fs16, styles.fw500]}>{`Panasonic gx100`}</Text>
                                    </View>
                                    <View style={[specStyles, { alignSelf: 'flex-start', }]}>
                                        <MaterialIcons name="camera" size={18} color={colors.black} />
                                        <Text style={[styles.fs16, styles.fw500]}>{`${formik.values.lense}`}</Text>
                                    </View>
                                    <View style={[specStyles, { flex: 1, flexDirection: 'row', gap: 10 }]}>
                                        <MaterialCommunityIcons name="hammer-screwdriver" size={18} color={colors.black} />
                                        <View style={[{ width: 120, justifyContent: 'center', }]}>
                                            <Text style={[styles.fs16, styles.fw500]}>ISO 600</Text>
                                        </View>
                                        <View style={[{ width: 90, justifyContent: 'center' }]}>
                                            <Text style={[styles.fs16, styles.fw500]}>f 3.5</Text>
                                        </View>
                                        <View style={[{ width: 100, justifyContent: 'center' }]}>
                                            <Text style={[styles.fs16, styles.fw500]}>1/600s</Text>
                                        </View>
                                    </View>
                                </View>

                                {formik.values.description && <View><Text>{`${formik.values.description}`}</Text></View>}

                                {
                                    formik.values.edit_soft && <View style={{ flex: 1, gap: 10, flexDirection: 'row', alignItems: 'center' }}>
                                        <View style={{ width: 20 }}>
                                            <Octicons name="paintbrush" size={18} color={colors.black} />
                                        </View>
                                        <View style={{ flexGrow: 1 }}>
                                            <Value value={formik.values.edit_soft} />
                                        </View>
                                    </View>
                                }
                                {
                                    formik.values.tags && <View style={{ flex: 1, gap: 10, flexDirection: 'row', alignItems: 'center' }}>
                                        <View style={{ width: 20 }}>
                                            <Ionicons name="pricetags-outline" size={22} color="black" />
                                        </View>
                                        <View style={{ flexGrow: 1 }}>
                                            <Value value={formik.values.tags} />
                                        </View>
                                    </View>
                                }

                                {
                                    showEdit &&
                                    <FCButton
                                        label="EDIT FOTO"
                                        buttonStyle={[styles.bgWhite]}
                                        labelStyle={[styles.fcBlack]}
                                        onPress={() => setEdit(true)}
                                    />
                                }

                            </View>
                        }


                        {
                            (editMode || isNewFoto) && <>

                                <View style={{ paddingLeft: 20, paddingRight: 20, marginBottom: 30 }}>
                                    {Object.entries(fieldMapping).map(
                                        ([key, value], i) =>
                                            <ValueDisplay
                                                key={i}
                                                isEditMode={editMode || isNewFoto}
                                                label={value.label}
                                                field={key}
                                                value={formik.values[key]}
                                                onPress={
                                                    (editMode || isNewFoto)
                                                        ? () => navigation.navigate(
                                                            'ValueEditor',
                                                            {
                                                                type: value.fieldType,
                                                                backPage: backPage,
                                                                data: { key, value },
                                                                inititalValue: formik.values[key],
                                                                error: formik.errors[key],
                                                                // onChange: () => { },
                                                                onSave: v => save(key, v)
                                                            }
                                                        ) : null}
                                            />
                                    )}
                                </View>
                                {
                                    !foto._id
                                        ? <FCButton
                                            label="PUBLISH FOTO"
                                            onPress={formik.handleSubmit}
                                        />
                                        : <FCButton
                                            label="DONE"
                                            onPress={() => setEdit(false)}
                                        />
                                }
                                {
                                    foto._id &&
                                    <FCButton
                                        label="DELETE"
                                        buttonStyle={[styles.bgWhite, { borderColor: colors.red, borderWidth: 1 }]}
                                        labelStyle={[styles.fcRed]}
                                        onPress={deleteFoto}
                                    />
                                }
                                {
                                    !foto._id &&
                                    <FCButton
                                        label="CANCEL"
                                        buttonStyle={[styles.bgWhite]}
                                        labelStyle={[styles.fcBlack]}
                                        onPress={cancel}
                                    />
                                }
                            </>
                        }
                    </>
                    : null
            }
        </ScrollView>
    );

}