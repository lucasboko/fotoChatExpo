import React from 'react';
import { useAppContext } from '~/context/AppContext'
import { UserFeed } from '~/pages/Feed/UserFeed'

export const Profile = () => {

    return (
        <UserFeed isLoggedInUser />
    );

}