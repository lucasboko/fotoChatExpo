import { View, Text } from 'react-native';

export const Overlay = props => {

    const { children, overlayStyle, bgColor } = props

    return (
        <View
            style={[
                {
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    bottom: 0,
                    left: 0,
                    backgroundColor: bgColor || 'rgba(255, 255, 255, 0.9)',
                    zIndex: 100
                },
                overlayStyle
            ]}
        >
            {children ? children : <Text />}
        </View>
    );

}