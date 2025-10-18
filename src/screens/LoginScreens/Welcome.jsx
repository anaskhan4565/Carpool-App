import React from 'react';
import { View, Text, Image, StyleSheet, Touchable, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import colors from '../../../assets/constants/colors';
import fonts from '../../../assets/constants/fonts';
import RightArrowBlue from '../../../assets/images/RightArrowBlue.svg';
import { useNavigation } from '@react-navigation/native';
import screens from '../../../assets/constants/screens';

const WelcomeScreen = () => {
    const navigation = useNavigation();
    const onPressHandle = () => {
        navigation.navigate(screens.HomePage);
    }
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.headingContainer}>
                <Text style={styles.heading}>Welcome to</Text>
                <Text style={styles.brand}>........</Text>
            </View>
            <Text style={styles.subtext}>Customising your experience</Text>
            <TouchableOpacity onPress={onPressHandle} style={styles.iconContainer}>
                <RightArrowBlue width={wp(20)} height={hp(10)} />
            </TouchableOpacity>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        // justifyContent: 'center',
        backgroundColor: colors.white,
    },
    headingContainer: {
        alignItems: 'center',
        marginBottom: hp(3),
        marginTop: hp(20),
    },
    heading: {
        fontSize: hp(3),
        fontFamily: fonts.UrbanistBold,
        color: colors.black,
    },
    brand: {
        fontSize: hp(4.5),
        fontFamily: fonts.UrbanistBold,
        color: colors.black,
        letterSpacing: 5,
    },
    subtext: {
        fontSize: hp(2),
        fontFamily: fonts.UrbanistRegular,
        color: colors.grey,
        marginBottom: hp(5),
    },
    iconContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
});

export default WelcomeScreen;
