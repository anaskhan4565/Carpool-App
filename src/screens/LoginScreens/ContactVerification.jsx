import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, TextInput, StyleSheet, Platform, KeyboardAvoidingView, ScrollView, Keyboard } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import CustomButton from '../../components/CustomButton';
import LeftArrowIcon from '../../../assets/images/LeftArrowIcon.svg';
import colors from '../../../assets/constants/colors';
import fonts from '../../../assets/constants/fonts';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import screens from '../../../assets/constants/screens';
import TitleHeader from '../../components/TitleHeader';

const ContactVerification = () => {
    const [otp, setOtp] = useState(['', '', '', '']);
    const [maskedOtp, setMaskedOtp] = useState(['', '', '', '']);
    const [timer, setTimer] = useState(39);
    const navigation = useNavigation();
    const inputRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];

    useEffect(() => {
        let interval = setInterval(() => {
            setTimer(prev => {
                if (prev <= 1) {
                    clearInterval(interval);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    const onPressHandle = () => {
        Keyboard.dismiss();
        navigation.navigate(screens.ChooseNewPassword);
    }

    const handleOtpChange = (text, index) => {
        let newOtp = [...otp];
        newOtp[index] = text;
        setOtp(newOtp);

        // Update masked value immediately
        let newMaskedOtp = [...maskedOtp];
        newMaskedOtp[index] = text ? "●" : "";
        setMaskedOtp(newMaskedOtp);

        if (text && index < 3) {
            inputRefs[index + 1].current.focus();
        } else if (!text && index > 0) {
            inputRefs[index - 1].current.focus();
        }

        if (newOtp.every(num => num !== '')) {
            console.log('OTP Verified:', newOtp.join(''));
        }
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
                    <TitleHeader title={"Contact Verification"} />

                    <Text style={styles.description}>Please enter the 4-digit code sent to</Text>
                    <Text style={styles.description}>hello.example@gmail.com</Text>

                    <View style={styles.otpContainer}>
                        {otp.map((digit, index) => (
                            <TextInput
                                key={index}
                                ref={inputRefs[index]}
                                style={styles.otpBox}
                                value={maskedOtp[index]}
                                onChangeText={(text) => handleOtpChange(text, index)}
                                maxLength={1}
                                keyboardType="number-pad"
                                secureTextEntry={false}
                                textAlign="center"
                                fontSize={hp(3.5)}
                            />
                        ))}
                    </View>

                    <Text style={styles.resendText}>
                        {timer > 0 ? `Resend code in ` : `Didn't receive the code? `}
                        <Text style={[styles.resendTime, { color: timer === 0 ? colors.darkCyan : colors.darkCyan }]}>
                            {timer > 0 ? `${timer}s` : '  Resend'}
                        </Text>
                    </Text>
                    <View style={styles.buttonContainer}>
                        <CustomButton
                            text="Next"
                            icon="arrow-right"
                            disabled={otp.some(num => num === '')}
                            image={require('../../../assets/images/RightArrow2.png')}
                            imageWidth={wp(5)}
                            imageHeight={hp(5)}
                            onPress={onPressHandle}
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
        paddingBottom: Platform.OS === 'ios' ? hp(4) : hp(2),
    },
    titleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        marginTop: Platform.OS === 'ios' ? hp(4) : hp(6),
        marginBottom: hp(5),
    },
    backButton: {
        position: 'absolute',
        left: wp(2),
    },
    backIcon: {
        width: wp(6),
        height: wp(6),
        resizeMode: 'contain',
    },
    header: {
        fontSize: hp(2.1),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
        textAlign: 'center',
    },
    description: {
        fontSize: hp(1.8),
        fontFamily: fonts.UrbanistRegular,
        color: colors.lightGrey,
    },
    otpContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        width: '100%',
        marginTop: hp(4),
    },
    otpBox: {
        width: wp(15),
        height: wp(15),
        borderRadius: wp(2),
        fontSize: hp(2.5),
        fontFamily: fonts.UrbanistBold,
        color: colors.black,
        backgroundColor: colors.textInputGrey,
        marginHorizontal: wp(2),
    },
    resendText: {
        fontSize: hp(1.8),
        fontFamily: fonts.UrbanistRegular,
        color: colors.black,
        marginTop: hp(5),
    },
    resendTime: {
        fontFamily: fonts.UrbanistSemiBold,
    },
    buttonContainer: {
        width: '100%',
        marginTop: hp(5),
        marginBottom: hp(6),
    },
});

export default ContactVerification;
