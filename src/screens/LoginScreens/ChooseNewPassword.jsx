import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform, KeyboardAvoidingView, ScrollView, Keyboard } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import CustomButton from '../../components/CustomButton';
import CustomInput from '../../components/CustomInput';
import LeftArrowIcon from '../../../assets/images/LeftArrowIcon.svg';
import colors from '../../../assets/constants/colors';
import fonts from '../../../assets/constants/fonts';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import screens from '../../../assets/constants/screens';

const ChooseNewPassword = () => {
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const navigation = useNavigation();

    const onPressHandle = () => {
        Keyboard.dismiss();
        navigation.navigate(screens.PasswordResetConfirm);
    }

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

                    <Text style={styles.header}>Choose new password</Text>

                    <CustomInput
                        label="Password"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry={true}
                        showEyeIcon={true}
                    />

                    <CustomInput
                        label="Re-enter password"
                        value={confirmPassword}
                        onChangeText={setConfirmPassword}
                        secureTextEntry={true}
                        showEyeIcon={true}
                    />
                    <View style={styles.buttonContainer}>
                        <CustomButton text="Reset password" onPress={onPressHandle} />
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
        paddingHorizontal: wp(5),
        paddingBottom: Platform.OS === 'ios' ? hp(4) : hp(2),
    },
    backButton: {
        marginTop: Platform.OS === 'android' ? hp(5) : hp(2),
    },
    backIcon: {
        width: wp(6),
        height: wp(6),
        resizeMode: 'contain',
    },
    header: {
        fontSize: hp(3),
        fontFamily: fonts.UrbanistBold,
        color: colors.black,
        marginTop: hp(3),
        marginBottom: hp(4),
    },
    subHeader: {
        fontSize: hp(1.8),
        fontFamily: fonts.UrbanistRegular,
        color: colors.lightGrey,
        marginBottom: hp(2),
    },
    buttonContainer: {
        marginTop: Platform.OS === 'android' ? hp(3) : hp(3),
        width: '100%',
    },
});

export default ChooseNewPassword;
