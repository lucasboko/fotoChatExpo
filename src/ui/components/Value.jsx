import {
    Text,
    View,
} from 'react-native';

import { styles } from '~/styles/styles'
import { Tags } from './Tags'

export const Value = props =>
    <View style={{ width: '100%', flexDirection: 'row', gap: 10 }}>
        {
            Array.isArray(props.value)
                ? <Tags value={props.value || []} />
                : <Text style={[styles.fs18]} >
                    {props.value}
                </Text>
        }
    </View>