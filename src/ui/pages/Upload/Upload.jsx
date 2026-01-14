import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { IconOutline } from "@ant-design/icons-react-native";
import { useNavigation } from '@react-navigation/native';

import { styles } from '~/styles/styles'
import {  useImagePicker }  from '~/hooks/hooks'

import { useAppContext } from '~/context/AppContext'
import { FCButton } from '~/components/FCButton'
import { Loader } from '~/components/Loader'
import { Overlay } from '~/components/Overlay'
import { Foto } from '~/components/Foto'

export const Upload = props => {

    const navigation = useNavigation();
    const { authedUser, setUser } = useAppContext()
    
    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const addFotoToProfile = foto => {

        let user = authedUser
        user._fotos.unshift(foto)
        setUser(user)
        setSuccess(true)

    }

    return (<View style={
        [
            styles.bgWhite,
            styles.wrapper,
            { flex: 1, alignItems: 'center', justifyContent: 'center' }
        ]
    }>
        {
            image
                ? <>
                    {
                        loading &&
                        <Overlay overlayStyle={{ justifyContent: 'center', alignItems: 'center' }}>
                            <Text style={[styles.fs18, styles.fw500]}>Loading</Text>
                            <Loader loaderStyle={styles.fs36} />
                        </Overlay>
                    }
                    {
                        success &&
                        <Overlay overlayStyle={{ justifyContent: 'center', alignItems: 'center', padding: 20, gap: 30 }}>
                            <IconOutline name='check-circle' style={[styles.fcGold, { fontSize: '60px' }]} />
                            <Text style={[styles.fs18]}>Foto successfully posted!</Text>
                            <FCButton
                                label="GOT IT!"
                                onPress={() => navigation.navigate('Profile')}
                            />
                        </Overlay>
                    }
                    <Foto
                        isNewFoto
                        selectedImage={image}
                        onSuccess={f => addFotoToProfile(f)}
                        onLoading={v => setLoading(v)}
                        onCancel={() => setImage(null)}
                        foto={{
                            pathname: image.assets[0].uri,
                            camera: 'Nikon Z',
                            lense: 'Nikkor Z MC 50mm f2.8',
                            country: 'Indonesia',
                            city: 'Jakarta',
                            description: '',
                            edit_soft: ['Photoshop', 'Luminar AI', 'Capture One'],
                            tags: ["Nature", "landscape", "Black & White"],
                            took_on: '',
                            filter: '',
                            strobe: [],
                            modifier: []
                        }}
                    />
                </>
                : <View style={[
                    styles.bgWhite, ,
                    { minHeight: 40, width: '100%' }
                ]}>
                    <FCButton
                        label="Upload new Foto"
                        icon="upload"
                        iconStyle={[styles.fcWhite]}
                        onPress={() => useImagePicker(setImage)}
                    />
                </View>
        }
    </View >
    );

}