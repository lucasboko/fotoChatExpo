import { Image } from 'react-native'

import { STATIC_URL } from  '~/env'
import { useAppContext } from '~/context/AppContext'

export const ProfilePicture = props => {


    const { authedUser } = useAppContext()
    const { style, profilepic, localPath } = props;

    const imagePathname = profilepic
        ? profilepic
        : (authedUser && authedUser.profilepic)
            ? authedUser.profilepic
            : `/uploads/profile/no_user.jpg`

    return <Image
        source={{
            uri: localPath || `${STATIC_URL}/${imagePathname}`
        }}
        style={style}
    />

}
