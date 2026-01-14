import { useEffect, useContext } from 'react';
import * as Font from 'expo-font';
import { Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import * as SecureStore from 'expo-secure-store';
import * as ImagePicker from 'expo-image-picker';


import { API_URL } from '~/env';

export const useFetch = (query, variables) => {

    return fetch(
        `${API_URL}/fcapi`,
        {
            method: "POST",
            headers: {
                "Authorization": "Authorization_token",
                "Content-Type": "application/json",
                "Accept": "application/json",
            },
            body: JSON.stringify({
                query,
                ...(variables ? variables : undefined)
            }),
        }
    ).then(res => res.json())
        .then(res => res)
        .catch(err => console.log('useFetch:error - - - - ', err))

}


export const useImagePicker = async setImage => {
    // No permissions request is necessary for launching the image library
    let result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.All,
        // allowsEditing: true,
        // aspect: [4, 3],
        quality: 1,
    });

    if (!result.canceled) {
        setImage(result);
    }

};


export const uploadProfilePic = async (result, name) => {

    const data = new FormData();
    data.append('fileData', {
        uri: result.assets[0].uri,
        type: result.assets[0].mimeType,
        name: name
    })

    const res = await fetch(
        `${API_URL}/upload-profilepic`,
        {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'multipart/form-data',
            },
            body: data,
        })

    if (res.status === 200) {
        const data = await res.json()
        return data.filename
    } else {

    }
}

export const useUploadFoto = async (result, width, height) => {

    const data = new FormData();
    data.append('width', width);
    data.append('height', height);
    data.append('fileData', {
        uri: result.assets[0].uri,
        type: result.assets[0].mimeType,
        name: result.assets[0].fileName
    })

    const res = await fetch(
        `${API_URL}/upload`,
        {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'multipart/form-data',
            },
            body: data,
        })

    if (res.status === 200) {
        const data = await res.json()
        return data.filename
    } else {

    }
}

export const useGetUser = async _id => {

    const query = `
        mutation {
            user(_id: "${_id}") { 
            status 
            token 
            _id 
            firstname 
            lastname 
            email 
            username
            profilepic 
            password 
            gender 
            country 
            city 
            description 
            cameras 
            lenses 
            editsoft 
            _fotos {
            _id pathname likes took_on
            }
            }
        }
    `
    const res = await useFetch(query)
    if (res.data) {
        return res.data.user
    } else {
        return null
    }
}


export const useUpdateUser = async (_id, field, value) => {

    let realValue = `value: "${value}" arr: []`

    if (Array.isArray(value)) {
        value = value.filter(n => n)
        let temp = ``
        temp = temp.concat(value.map(v => v && `\"${v}\"`))
        realValue = `value: "" arr: [${temp}]`
    }

    const query = `
        mutation {
                updateUser(updateData: {
                    _id: "${_id}"
                    field: "${field}"
                    ${realValue}
                }) {  status  ${field}  }
        }
    `

    const res = await useFetch(query)

    if (res.data) {
        return res.data.updateUser
    } else {
        return null
    }
}

export const useUpdateFoto = async (_id, field, value) => {

    let realValue = `value: "${value}" arr: []`

    if (Array.isArray(value)) {
        value = value.filter(n => n)
        let temp = ``
        temp = temp.concat(value.map(v => v && `\"${v}\"`))
        realValue = `value: "" arr: [${temp}]`
    }

    const query = `
        mutation {
                updateUser(updateFotoData: {
                    _id: "${_id}"
                    field: "${field}"
                    ${realValue}
                }) {  status  ${field}  }
        }
    `
    console.log('useUpdateFoto - - - ', query)

    const res = await useFetch(query)

    if (res.data) {
        return res.data.updateFoto
    } else {
        return null
    }
}


export const useGetFeed = async () => {

    const query = `
        query {
            users {
                _id
                username
                firstname
                lastname
                profilepic
                _fotos {
                    pathname
                }
            }
        }
    `

    const res = await useFetch(query)
    
    if (res.data) {
        return res.data.users
    } else {
        return null
    }
}


export const useGetFoto = async id => {

    const query = `
        mutation {
            foto(_id: "${id}") { 
            _id pathname camera lense country city edit_soft tags
            filter took_on strobe modifier likes _user { _id }
            }
        }
    `
    const res = await useFetch(query)
    if (res.data) {
        return res.data.foto
    } else {
        return null
    }
}

export const useAddFoto = async foto => {

    const query = `
        mutation {
            addFoto(fotoInput: {
            pathname: "${foto.pathname}",
            camera: "${foto.camera}", 
            lense: "${foto.lense}", 
            country: "${foto.country}", 
            city: "${foto.city}", 
            edit_soft: "${foto.edit_soft}", 
            tags: "${foto.tags}", 
            filter: "${foto.filter}", 
            took_on: "${foto.took_on}", 
            _user: "${foto._user}",
            strobe: "${foto.strobe}", 
            modifier: "${foto.modifier}",
            }) {
            pathname
            _user {
                firstname
                lastname
            }
            }
        }
      `

    const res = await useFetch(query)

    if (res.data && res.data.addFoto) {
        return res.data.addFoto
    } else {
        return null
    }
}


export const useSetSecureAuth = async (key, value) => {
    await SecureStore.setItemAsync(key, value);
}


export const useGetSecureAuth = async () => {

    let result = await SecureStore.getItemAsync('logged_in_user');
    if (result) {

        const user = JSON.parse(result)

        const res = await useFetch(`
            mutation {
            isAuthed(authInput: {
                _id: "${user._id}",
                email: "${user.email}",
                token: "${user.token}"
            }) { 
                status
                token 
                _id 
                firstname 
                lastname 
                email 
                username
                profilepic 
                password 
                gender 
                country 
                city 
                description 
                cameras 
                lenses 
                editsoft
                _fotos {
                    _id pathname likes took_on
                }

            }
            }
      `)

        if (res.data.isAuthed.status === 200) {
            return res.data.isAuthed
        } else if (res.data.isAuthed.status === 400 && res.data.isAuthed.token === 'Token expired') {
            await SecureStore.deleteItemAsync('logged_in_user')
            result = null
        }

    }

    return result

}


export const useAuthentication = user => {

    var query = `
        mutation {
            login(loginInput: {
            email: "${user.email}"
            password: "${user.password}"
            }) { status 
                token 
                _id 
                firstname 
                lastname 
                email 
                username
                profilepic 
                password 
                gender 
                country 
                city 
                description 
                cameras 
                lenses 
                editsoft
                _fotos {
                    _id pathname likes took_on
                }
            }
        }
    `

    return useFetch(query)

}


export const useCheckEmailDuplicate = email => {

    var query = ` mutation {  emailFound(email: "${email}")  { status, email }} `

    return useFetch(query)
}


export const useRegister = user => {

    var query = `
        mutation {
            register(registerInput: {
            firstname: "${user.firtsname}"
            lastname: "${user.lastname}"
            email: "${user.email}"
            username: "${user.username}"
            password: "${user.password}"
            }) {
                status email firstname lastname username
            }
        }
    `

    return useFetch(query)

}


export const useFonts = async () => {

    await Font.loadAsync({
        antoutline: require('@ant-design/icons-react-native/fonts/antoutline.ttf'),
        antfill: require('@ant-design/icons-react-native/fonts/antfill.ttf'),
    });
}


export const usePreventExit = (newVal, oldVal) => {

    const navigation = useNavigation();
    const hasUnsavedChanges = Boolean(newVal !== oldVal);
    
    useEffect(
        () =>
            navigation.addListener('beforeRemove', (e) => {
                
                if (!hasUnsavedChanges || e.data.action.type === 'NAVIGATE') {
                    // If we don't have unsaved changes, then we don't need to do anything
                    return;
                }

                // Prevent default behavior of leaving the screen
                e.preventDefault();
                
                // Prompt the user before leaving the screen
                Alert.alert(
                    'Discard changes?',
                    'You have unsaved changes. Are you sure to discard them and leave the screen?',
                    [
                        { text: "Don't leave", style: 'cancel', onPress: () => { } },
                        {
                            text: 'Discard',
                            style: 'destructive',
                            // If the user confirmed, then we dispatch the action we blocked earlier
                            // This will continue the action that had triggered the removal of the screen
                            onPress: () => navigation.dispatch(e.data.action),
                        },
                    ]
                );


            }),
        [navigation, hasUnsavedChanges]
    );
}