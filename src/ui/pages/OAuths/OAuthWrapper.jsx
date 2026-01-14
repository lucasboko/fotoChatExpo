// import React, { useState } from 'react';
// import {
//     KeyboardAvoidingView,
//     TouchableWithoutFeedback,
//     Keyboard,

//     ImageBackground,
//     Platform,
//     View, Text,
// } from 'react-native';

// import {
//     styles,
//     Logo,

//     Login,
//     CreateAccount,
//     ForgotPassword,
//     FCButton,
//     AccountCreated,

// } from '~/';


// import { styles } from '~/styles/styles'
// import { ForgotPassword } from '~/OAuths/ForgotPassword'
// import { CreateAccount } from '~/OAuths/CreateAccount'
// import { AccountCreated } from '~/OAuths/AccountCreated'
// import { Logo } from '~/components/Logo'
// import { FCButton } from '~/components/FCButton'

// const daniela = require('../../../../assets/daniela.png');

// export const OAuthWrapper = props => {

//     const [auth, setAuthMode] = useState('CreateAccount');

//     return (
//         <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
//             <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
//                 <ImageBackground
//                     source={daniela}
//                     resizeMode="cover"
//                     style={[styles.splashImage]}
//                 >
//                     <View style={{ marginTop: 120, marginBottom: 50, gap: 20 }} >
//                         <Logo />
//                         <Text style={[styles.fw500, styles.fs18, { textAlign: 'center' }]} >
//                             {`Share your beautiful work and \n connect with talented artists like you.`}
//                         </Text>
//                     </View>
//                     {
//                         auth === 'SplashScreen'
//                             ? <View style={{ flexDirection: 'column', flex: 1, width: '100%', padding: 20}}>
//                                 <View style={{ marginTop: 100, flexGrow: 1, gap: 20 }} />
//                                 <View style={{ display: 'flex', height: 200, alignItems: 'center' }}>

//                                     <FCButton
//                                         label="LOGIN"
//                                         buttonStyle={[styles.bgWhite]}
//                                         labelStyle={[styles.fcBlack]}
//                                         onPress={() => setAuthMode('Login')}
//                                     />

//                                     <FCButton
//                                         label="CREATE ACCOUNT"
//                                         labelStyle={[styles.fcWhite]}
//                                         onPress={() => setAuthMode('CreateAccount')}
//                                     />

//                                 </View>
//                             </View>
//                             : <View style={[
//                                 styles.bgWhite,
//                                 {
//                                     flex: 1,
//                                     height: 'calc(100vh - 250)',
//                                     alignItems: 'center',
//                                     width: '100%',
//                                     paddingTop: 80,
//                                     paddingLeft: 20,
//                                     paddingRight: 20,
//                                     borderTopLeftRadius: 30,
//                                     borderTopRightRadius: 30,
//                                 }
//                             ]}>
//                                 {auth === 'Login' && <Login setAuthMode={setAuthMode} {...props} />}
//                                 {auth === 'CreateAccount' && <CreateAccount setAuthMode={setAuthMode} {...props} />}
//                                 {auth === 'ForgotPassword' && <ForgotPassword setAuthMode={setAuthMode} {...props} />}
//                                 {auth === 'AccountCreated' && <AccountCreated setAuthMode={setAuthMode} {...props} />}

//                             </View>
//                     }

//                 </ImageBackground>
//             </TouchableWithoutFeedback>
//         </KeyboardAvoidingView>
//     )
// };