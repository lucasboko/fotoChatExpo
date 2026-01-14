import { useState } from 'react';
import { Text } from 'react-native'

import { styles } from '~/styles/styles'

export const Loader = props => {
    const [dot, setDot] = useState('')
    setTimeout(() => setDot(`${dot.length > 3 ? '' : dot}.`), 300)
    return <Text style={[
        styles.fs18, 
        styles.fcGold, 
        {padding: 0, margin: 0},
        props.loaderStyle
    ]}>{dot}</Text>
}