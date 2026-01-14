import {
    Text,
    View,
    Pressable,
} from 'react-native';
import { Entypo } from '@expo/vector-icons';

import { styles, colors } from '~/styles/styles'
import { Value } from './Value'

export const ValueDisplay = props => {

    const { isEditMode, value, label, onPress, field } = props;
    
    const showValue = () => {
        if (
            !isEditMode &&
            (
                (!Array.isArray(value) && !value) ||
                (Array.isArray(value) && value.length < 1)
            )
        )
            return false

        return true
    }


    return <>
        {
            showValue() && <Pressable onPress={onPress}>
                <View style={[
                    {
                        width: '100%',
                        borderRadius: 3,
                        padding: 5,
                        flex: 1,
                        paddingLeft: 0,
                        flexDirection: 'row',
                        marginTop: 10,
                        borderBottomColor: colors.brightGrey,
                        borderBottomWidth: 1,
                        paddingBottom: 15
                    }
                ]}>
                    <View style={{
                        display: 'flex',
                        flexGrow: 1,
                        alignItems: 'left',
                        flexWrap: 'wrap',
                    }}>
                        <Text style={[styles.fcDarkGrey]}>{label}</Text>
                        <Value value={value} />
                    </View>
                    <View style={{
                        width: 40,
                        display: 'flex',
                        alignItems: 'flex-end',
                        justifyContent: 'center'
                    }}>
                        {
                            isEditMode && <Entypo
                                name="chevron-thin-right"
                                size={16}
                                color={colors.darkGrey}
                            />
                        }
                    </View>
                </View>
            </Pressable>
        }
    </>
}