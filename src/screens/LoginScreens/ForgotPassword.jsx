import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform, KeyboardAvoidingView, ScrollView, Keyboard } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import CustomButton from '../../components/CustomButton';
import CustomInput from '../../components/CustomInput';

import LockIcon from '../../../assets/images/LockIcon.svg';
import LeftArrowIcon from '../../../assets/images/LeftArrowIcon.svg';
import colors from '../../../assets/constants/colors';
import fonts from '../../../assets/constants/fonts';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import screens from '../../../assets/constants/screens';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigation = useNavigation();

    const onPressHandle = () => {
        Keyboard.dismiss();
        setIsLoading(true);

        // Simulate API call with a 1-second delay
        setTimeout(() => {
            setIsLoading(false);
            navigation.navigate(screens.ContactVerification);
        }, 1000);
    };

    return (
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


                    <View style={styles.lockContainer}>
                        <LockIcon width={wp(27)} height={hp(12)} />
                    </View>


                    <Text style={styles.title}>Forgot password?</Text>


                    <Text style={styles.subtitle}>
                        Please enter the email associated to your account
                    </Text>

                    <View style={styles.inputContainer}>
                        <CustomInput
                            label="Email"
                            value={email}
                            onChangeText={setEmail}
                            placeholder="hello.example@gmail.com"
                        />
                    </View>

                    <View style={styles.buttonContainer}>
                        <CustomButton
                            text="Send email"
                            onPress={onPressHandle}
                            isLoading={isLoading}
                        />
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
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
        paddingHorizontal: wp(5),
        paddingTop: Platform.OS === 'android' ? hp(3) : hp(0.5),
        paddingBottom: Platform.OS === 'ios' ? hp(4) : hp(2),
    },
    backButton: {
        alignSelf: 'flex-start',
        marginTop: hp(2),
    },
    backIcon: {
        width: wp(6),
        height: wp(6),
        resizeMode: 'contain',
    },
    lockContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: hp(6),
    },
    title: {
        fontSize: hp(2.8),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
        textAlign: 'center',
        marginTop: hp(2),
    },
    subtitle: {
        fontSize: hp(1.9),
        fontFamily: fonts.UrbanistRegular,
        color: colors.lightGrey,
        textAlign: 'center',
        width: '80%',
        marginTop: hp(1),
    },
    inputContainer: {
        width: '100%',
        marginTop: hp(3),
    },
    buttonContainer: {
        width: '100%',
        marginTop: hp(4),
        marginBottom: hp(6),
    },
});

export default ForgotPassword;
