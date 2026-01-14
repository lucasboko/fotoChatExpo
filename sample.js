import { LogBox, Image } from 'react-native';
LogBox.ignoreLogs([/^Require cycle:/])
LogBox.ignoreAllLogs()

import React, { useEffect, useContext, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { IconOutline, IconFill } from "@ant-design/icons-react-native";

import { AppContext } from '~/context/AppContext'
import { useFonts, useGetSecureAuth, useGetFeed, } from '~/hooks/hooks'
import { styles, colors } from '~/styles/styles'

import { OAuths } from '~/pages/OAuths/OAuths'
import { FeedNavigation } from '~/pages/Feed/FeedNavigation'
import { UserFeed } from '~/pages/Feed/UserFeed'
import { ImageSpecification } from '~/pages/Feed/ImageSpecification'

import { ChatNavigation } from '~/pages/Chats/ChatNavigation'
import { ChatRoom } from '~/pages/Chats/ChatRoom'
import { EditProfile } from '~/pages/Profile/EditProfile'
import { Profile } from '~/pages/Profile/Profile'

import { Upload } from '~/pages/Upload/Upload'

import { BackButton } from '~/components/BackButton'
import { ValueEditor } from '~/pages/Profile/ValueEditor'
import { ProfilePicture } from '~/components/ProfilePicture'
import { Search } from '~/pages/Search/Search'

const BottomTabs = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

export const menuItems = {
  'Home': {
    iconName: 'home'
  },
  'Chat': {
    iconName: 'message'
  },
  'Upload': {
    iconName: 'plus-circle'
  },
  'Search': {
    iconName: 'search'
  },
  'Profile': {
    iconName: 'user'
  }
}


const menuOptions = ({ route }) => ({
  tabBarShowLabel: false,
  tabBarIcon: ({ focused, color, size }) => {
    return (
      route.name !== 'Profile'
      && route.name !== 'UserFeed'
      && route.name !== 'Upload'
    ) ? <IconOutline
      name={menuItems[route.name].iconName}
      style={[styles.fs30, { color: color }]}
    />
      : route.name === 'Upload'
        ? <IconFill
          name={`plus-circle`}
          size={40}
          style={[{ color: colors.gold }]}
        />
        : <ProfilePicture style={styles.userMenuItem(focused)} />;
  },
  tabBarActiveTintColor: colors.gold,
  tabBarInactiveTintColor: colors.black,
})

export default function App({ navigation }) {

  const [info, setContext] = useState({
    fontLoaded: false,
    authedUser: undefined,
    feed: undefined
  });

  const setUser = user => {
    setContext({
      ...info,
      authedUser: {
        ...info.authedUser,
        ...user
      }
    })

  }

  const preLoad = async () => {

    await useFonts();
    const user = await useGetSecureAuth()
    let users = await useGetFeed()

    setContext({
      ...info,
      fontLoaded: true,
      authedUser: user ? user : undefined,
      feed: users,
    })
  };

  useEffect(() => {
    preLoad();
  }, [])

  const AppComponent = ({ route, navigation }) =>
    <BottomTabs.Navigator screenOptions={menuOptions}>

      <BottomTabs.Screen
        name="Home"
        component={FeedNavigation}
        options={{ headerShown: false, }}
      />

      <BottomTabs.Screen
        name="Search"
        component={Search}
        options={{ headerShown: false }}
      />

      <BottomTabs.Screen
        name="Upload"
        component={Upload}
        options={{
          headerShown: true,
          headerTitle: 'New work',
        }}
      />

      <BottomTabs.Screen
        name="Chat"
        component={ChatNavigation}
        options={{ headerShown: false }}
      />

      <BottomTabs.Screen
        name="Profile"
        component={Profile}
        options={{
          headerShown: true,
          headerTitle: ''
        }}
      />

    </BottomTabs.Navigator>

  return <AppContext.Provider value={{ ...info, setUser }} >
    {
      info.fontLoaded && <>
        {
          !info.authedUser
            ? <OAuths />
            : <NavigationContainer>
              <Stack.Navigator>
                <Stack.Screen
                  name="App"
                  options={{
                    title: '',
                    headerShown: false,
                  }}
                >
                  {(props) => <AppComponent {...props} />}
                </Stack.Screen>

                <Stack.Screen
                  name="ChatRoom"
                  component={ChatRoom}
                  options={({ route, navigation }) => ({
                    title: 'ChatRoom',
                    headerShown: true,
                    headerLeft: () => <BackButton data={{ user: route.params.user, navigation }} isChatRoom />,
                    headerTitle: ''
                  })}
                />

                <Stack.Screen
                  name="UserFeed"
                  component={UserFeed}
                  options={({ route, navigation }) => ({
                    title: 'User Feed',
                    headerShown: true,
                    headerLeft: () => <BackButton data={{ user: route.params.user, navigation }} />,
                    headerTitle: ''
                  })}
                />

                <Stack.Screen
                  name="EditProfile"
                  component={EditProfile}
                  options={({ route, navigation }) => ({
                    title: 'Edit Profile',
                    headerShown: true,
                    headerLeft: () => <BackButton data={{ user: info.authedUser, navigation }} />,
                    headerTitle: ''
                  })}
                />

                <Stack.Screen
                  name="ImageSpecification"
                  component={ImageSpecification}
                  options={({ route, navigation }) => ({
                    title: 'Image Specification',
                    headerShown: true,
                    headerLeft: () => <BackButton data={{
                      user: route.params.user,
                      navigation
                    }} />,
                    headerTitle: ''
                  })}
                />

                <Stack.Screen
                  name="ValueEditor"
                  component={ValueEditor}
                  options={({ route, navigation }) => ({
                    presentation: 'modal',
                    headerShown: true,
                    headerLeft: () => <BackButton data={{ user: info.authedUser, navigation }} />,
                    headerTitle: ''
                  })}
                />

              </Stack.Navigator>

            </NavigationContainer>
        }
      </>
    }
    {/* {
      info.fontLoaded && <>
        {
          <NavigationContainer>
            <Stack.Navigator>
              <Stack.Screen
                name="Upload"
                component={Upload}
                // options={({ route, navigation }) => ({
                //   title: 'Upload',
                //   headerShown: true,
                //   headerLeft: () => <BackButton data={{ user: info.authedUser, navigation }} />,
                //   headerTitle: ''
                // })}
              />

            </Stack.Navigator>
          </NavigationContainer>
        }
      </>
    } */}
    <StatusBar style="auto" />

  </AppContext.Provider>

}

