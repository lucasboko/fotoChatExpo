import { useEffect, useState } from 'react';
import { View, Text, ScrollView, Image } from 'react-native'

import { styles } from '~/styles/styles'
import { useGetFoto } from '~/hooks/hooks'
import { Foto } from '~/components/Foto'
import { ProfilePicture } from '~/components/ProfilePicture'
import { MessageBox } from '~/components/MessageBox'

import { chats } from '../dataMock'

const daniela = require('../../../assets/daniela.png');

export const Comments = props => {

    const [text, setText] = useState(null)

    useEffect(() => {
    }, [])

    return (
        <View style={[styles.bgWhite, { flex: 1, width: '100%', padding: 20, paddingTop: 0 }]}>
            <ScrollView
                showsVerticalScrollIndicator={false}
                showsHorizontalScrollIndicator={false}
                style={{ marginBottom: 70, }}
            >
                {chats.slice(0, 10).map((c, i) => 
                <View key={c.id} style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingBottom: 10, paddingTop: 10 }}>
                    <Image source={daniela} style={{ width: 30, height: 30, borderRadius: 100 }} />
                    <Text style={[styles.fs16, { flexWrap: 'wrap'}]}>{c.msg}</Text>
                </View>)}
            </ScrollView>
            <View style={{ flex: 1, position: 'absolute', bottom: 40, }}>
                <MessageBox />
            </View>
        </View>
    );

}