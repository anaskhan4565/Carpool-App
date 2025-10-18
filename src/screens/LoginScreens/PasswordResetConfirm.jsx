import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import CustomButton from '../../components/CustomButton';
import LeftArrowIcon from '../../../assets/images/LeftArrowIcon.svg';
import TickIcon from '../../../assets/images/TickIcon.svg';
import colors from '../../../assets/constants/colors';
import fonts from '../../../assets/constants/fonts';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import screens from '../../../assets/constants/screens';

const PasswordResetConfirm = () => {
    const navigation = useNavigation();
    const onpressHandle = () => {
        navigation.navigate(screens.SignIn)

    }
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.headerContainer}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <LeftArrowIcon style={styles.backIcon} />
                </TouchableOpacity>
            </View>

            <View style={styles.iconContainer}>
                <TickIcon width={wp(25)} height={hp(10)} />
            </View>

            <Text style={styles.title}>All Set</Text>
            <Text style={styles.description}>You’ll be signed in to your account in a moment. If nothing happens, click Continue</Text>

            <View style={styles.buttonContainer}>
                <CustomButton text="Continue"
                    icon="arrow-right" onPress={onpressHandle}
                    backgroundColor={colors.textInputGrey}
                    image={require('../../../assets/images/RightArrow2.png')}
                />
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        backgroundColor: colors.white,
        paddingHorizontal: wp(5),
        paddingTop: Platform.OS === 'android' ? hp(5) : hp(1),

    },
    headerContainer: {
        position: 'absolute',
        top: Platform.OS === 'ios' ? hp(10) : hp(6),
        left: wp(5),
    },
    backButton: {
        width: wp(8),
        height: wp(8),
    },
    backIcon: {
        width: '100%',
        height: '100%',
        resizeMode: 'contain',
    },
    iconContainer: {
        alignItems: 'center',
        marginBottom: hp(2),
        marginTop: hp(10),
    },
    title: {
        fontSize: hp(2.5),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
        textAlign: 'center',
        marginBottom: hp(1),
    },
    description: {
        fontSize: hp(1.8),
        fontFamily: fonts.UrbanistRegular,
        color: colors.lightGrey,
        textAlign: 'center',
        paddingHorizontal: wp(4),
        paddingTop: hp(1),
    },
    buttonContainer: {
        position: 'absolute',
        bottom: hp(6),
        width: '100%',
    },
});

export default PasswordResetConfirm;
