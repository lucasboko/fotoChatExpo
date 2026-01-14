import { useEffect, useState } from 'react';
import { View, Text } from 'react-native'

import { styles } from '~/styles/styles'
import { useGetFoto } from '~/hooks/hooks'
import { Foto } from '~/components/Foto'
import { Loader } from '~/components/Loader'

export const ImageSpecification = props => {

    const [foto, setFoto] = useState(null)

    useEffect(() => {

        const loadFoto = async () => {
            if (props.route.params && props.route.params._id) {
                const res = await useGetFoto(props.route.params._id)
                setFoto(res)
            }
        };

        loadFoto()

    }, [])

    return (
        <View style={
            [
                styles.bgWhite,
                styles.wrapper,
                { flex: 1, alignItems: 'center', justifyContent: 'center' }
            ]
        }>
            {
                foto
                    ? <Foto foto={foto} isEditMode={false} backPage='ImageSpecification' />
                    : <>
                        <Text style={styles.fs18}>Loading Foto</Text>
                        <Loader loaderStyle={styles.fs36} />
                    </>
            }
        </View>
    );

}