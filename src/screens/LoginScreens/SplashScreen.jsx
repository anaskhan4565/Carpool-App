import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import CustomButton from '../../components/CustomButton';
import colors from '../../../assets/constants/colors';
import fonts from '../../../assets/constants/fonts';
import AppleIcon from '../../../assets/images/AppleIcon.svg';
import GoogleIcon from '../../../assets/images/GoogleIcon.svg';
import { useNavigation } from '@react-navigation/native';
import screens from '../../../assets/constants/screens';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';


const SplashScreen = () => {
    const navigation = useNavigation();
    const onHandlePress = () => {
        navigation.navigate(screens.SignIn)
    }
    return (

        <View style={styles.container}>
            <Text style={styles.heading}>Exciting adventures await you, let's launch your journey!</Text>

            <TouchableOpacity style={styles.authButton} onPress={() => { navigation.navigate(screens.ProfileSetUp) }}>
                <GoogleIcon width={wp(5.5)} height={hp(4)} style={styles.icon} />
                <Text style={styles.authText}>Continue with Google</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.authButton} onPress={() => { navigation.navigate(screens.ProfileSetUp) }}   >
                <AppleIcon width={wp(5.5)} height={hp(3.5)} style={styles.icon} />
                <Text style={styles.authText}>Continue with Apple</Text>
            </TouchableOpacity>


            <View style={styles.orContainer}>
                <View style={styles.line} />
                <Text style={styles.orText}>OR</Text>
                <View style={styles.line} />
            </View>

            <CustomButton text="Sign in with email"
                onPress={onHandlePress}
            />

            <View style={styles.footerContainer}>
                <Text style={styles.footerText}>Dont have an account?</Text>
                <TouchableOpacity onPress={() => navigation.navigate(screens.SignUp)}>
                    <Text style={styles.signUp}> Sign up</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.white,
        paddingHorizontal: wp(5),
    },
    heading: {
        fontSize: hp(2.8),
        // fontWeight: 'bold',
        textAlign: 'left',
        marginBottom: 20,
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
        marginTop: '60%',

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
    icon: {
        width: wp(5),
        height: hp(3),
        marginRight: 10,
        resizeMode: "contain",
    },
    authText: {
        fontSize: hp(1.9),
        fontFamily: fonts.UrbanistRegular,
        color: colors.black,
    },
    orContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        width: 353,
        marginVertical: 30,
    },
    line: {
        flex: 1,
        height: 1,
        backgroundColor: "#8C919E80",
    },
    orText: {
        marginHorizontal: 10,
        fontSize: hp(1.6),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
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
});

export default SplashScreen;
