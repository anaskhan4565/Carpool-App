import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, Platform, KeyboardAvoidingView, ScrollView, Keyboard } from 'react-native';
import CustomButton from '../../components/CustomButton';
import colors from '../../../assets/constants/colors';
import fonts from '../../../assets/constants/fonts';
import AppleIcon from '../../../assets/images/AppleIcon.svg';
import GoogleIcon from '../../../assets/images/GoogleIcon.svg';
import EyeIcon from '../../../assets/images/EyeIcon.svg';
import { useNavigation } from '@react-navigation/native';
import screens from '../../../assets/constants/screens';
import CustomInput from '../../components/CustomInput';
import { SafeAreaView } from 'react-native-safe-area-context';
import LeftArrowIcon from '../../../assets/images/LeftArrowIcon.svg'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import KeyboardDismissWrapper from '../../components/KeyboardDismissWrapper';

const SignIn = () => {
    const [isEmailFocused, setIsEmailFocused] = useState(false);
    const [isPasswordFocused, setIsPasswordFocused] = useState(false);
    const [email, setEmail] = useState();
    const [password, setPassword] = useState();
    const [isLoading, setIsLoading] = useState(false);
    const navigation = useNavigation();
    const onHandlePress = () => {
        Keyboard.dismiss();
        setIsLoading(true);

        // Simulate API call with a 1-second delay
        setTimeout(() => {
            setIsLoading(false);
            navigation.navigate(screens.HomePage);
        }, 1000);
    };

    return (
        <KeyboardDismissWrapper>
            <SafeAreaView style={styles.safeArea}>
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={styles.container}
                    keyboardVerticalOffset={Platform.OS === 'ios' ? 10 : 0}
                    enabled>
                    <ScrollView
                        contentContainerStyle={styles.scrollViewContent}
                        keyboardShouldPersistTaps="handled"
                        showsVerticalScrollIndicator={false}>
                        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                            <LeftArrowIcon style={styles.backIcon} />
                        </TouchableOpacity>

                        <View style={styles.headerContainer}>
                            <Text style={styles.header}>Login to your account</Text>
                        </View>
                        <View style={styles.inputContainer}>
                            <CustomInput
                                label="Email"
                                placeholder="Hello@example.com"
                                value={email}
                                onChangeText={setEmail}
                                labelColor={"#8C919E"}
                            />
                        </View>
                        <View style={styles.inputContainer}>
                            <CustomInput
                                label="Password"
                                labelColor={"#8C919E"}
                                value={password}
                                onChangeText={setPassword}
                                showEyeIcon={true}
                                secureTextEntry={true}
                            />
                        </View>
                        <View style={styles.buttonContainer}>
                            <CustomButton
                                text="Login to account"
                                onPress={onHandlePress}
                                isLoading={isLoading}
                            />
                        </View>
                        <View style={styles.footerContainer}>
                            <Text style={styles.footerText}>Forgot Password?</Text>
                            <TouchableOpacity onPress={() => navigation.navigate(screens.ForgotPassword)}>
                                <Text style={styles.signUp}> Reset</Text>
                            </TouchableOpacity>
                        </View>

                        <View style={styles.dividerContainer}>
                            <View style={styles.line} />
                            <Text style={styles.orText}>OR</Text>
                            <View style={styles.line} />
                        </View>

                        <TouchableOpacity style={styles.authButton}>
                            <GoogleIcon width={24} height={24} style={styles.icon} />
                            <Text style={styles.authText}>Continue with Google</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.authButton}>
                            <AppleIcon width={24} height={24} style={styles.icon} />
                            <Text style={styles.authText}>Continue with Apple</Text>
                        </TouchableOpacity>
                    </ScrollView>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </KeyboardDismissWrapper>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.white,
    },
    container: {
        flex: 1,
    },
    scrollViewContent: {
        flexGrow: 1,
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: Platform.OS === 'android' ? 30 : 5,
        paddingBottom: Platform.OS === 'ios' ? 40 : 20,
    },
    headerContainer: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
    },
    backButton: {
        alignSelf: 'flex-start',
        marginTop: '1%',
    },
    backIcon: {
        width: 24,
        height: 24,
        resizeMode: 'contain',
    },
    header: {
        fontSize: hp(3.1),
        fontFamily: fonts.InterBold,
        fontWeight: 'bold',
        color: "#101010",
        textAlign: 'left',
        marginVertical: '10%',
    },
    label: {
        alignSelf: 'flex-start',
        fontSize: 14,
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
        marginBottom: 5,
    },
    inputContainer: {
        width: '100%',
        marginVertical: '1%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonContainer: {
        width: '100%',
        marginTop: '1%',
    },
    dividerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
        marginVertical: 20,
    },
    line: {
        flex: 1,
        height: 1,
        backgroundColor: colors.lightGrey,
    },
    orText: {
        marginHorizontal: 10,
        fontSize: 14,
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
    },
    authButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        height: hp(7.3),
        borderWidth: 1,
        borderColor: colors.extraLightGrey,
        borderRadius: 8,
        marginVertical: 9,
    },
    footerContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: hp(3.5),
        marginBottom: hp(1.5),
    },
    footerText: {
        fontSize: hp(1.7),
        color: colors.lightGrey,
        fontFamily: fonts.UrbanistRegular,
    },
    signUp: {
        color: colors.darkCyan,
        fontWeight: 'bold',
        fontFamily: fonts.UrbanistSemiBold,
        marginLeft: wp(1),
        fontSize: hp(1.7),
    },

    icon: {
        marginRight: 10,
    },
    authText: {
        fontSize: 16,
        fontFamily: fonts.UrbanistRegular,
        color: colors.black,
    },
});

export default SignIn;
