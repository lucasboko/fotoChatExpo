import { Children } from 'react';
import { Text, View } from 'react-native';
import { styles, colors } from '~/styles/styles'

export const Tags = ({ value }) => value.map(
    (v, i) => <Tag key={i} children={v} />
)

export const Tag = ({ children }) => <View style={[
    styles.bgWhite,
    {
        borderRadius: 3,
        borderWidth: 1,
        borderColor: colors.gold,
        padding: 5,
        paddingTop: 2,
        paddingBottom: 2,
        // marginTop: 5
    }
]}>
    <Text style={[styles.fcGold, styles.fw500]}>{children}</Text>
</View>