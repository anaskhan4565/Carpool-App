import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useNavigation } from '@react-navigation/native';

import PaymentIcon from '../../../../../assets/images/PaymentIcon.svg';
import LeftArrowIcon from '../../../../../assets/images/LeftArrowIcon.svg';
import colors from '../../../../../assets/constants/colors';
import fonts from '../../../../../assets/constants/fonts';
import TitleHeader from '../../../../components/TitleHeader';

const BookingReciept = ({ route }) => {
    const navigation = useNavigation();
    const { price, paymentMethod } = route.params;

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.headerContainer}>
                <TitleHeader title={"Reciept"} />
            </View>



            <View style={styles.bannerContainer}>
                <Text style={styles.bannerText}>Thanks for riding with us</Text>
                <Image source={require('../../../../../assets/images/RecieptCar.png')} style={styles.carImage} />
            </View>

            {/* Total Amount */}
            <View style={styles.totalContainer}>
                <Text style={styles.totalLabel}>Total</Text>
                <Text style={styles.totalAmount}>USD {price}</Text>
            </View>

            {/* Breakdown */}
            <View style={styles.breakdownContainer}>
                <View style={styles.breakdownRow}>
                    <Text style={styles.breakdownText}>Subtotal</Text>
                    <Text style={styles.breakdownAmount}>USD {price}</Text>
                </View>
                <View style={styles.breakdownRow}>
                    <Text style={styles.discountAmount}>Booking fee</Text>
                    <Text style={styles.discountAmount}>USD 5.32</Text>
                </View>
                <View style={styles.breakdownRow}>
                    <Text style={styles.discountAmount}>Rounding</Text>
                    <Text style={styles.discountAmount}>USD 5.32</Text>
                </View>
                <View style={styles.breakdownRow}>
                    <Text style={[styles.discountText]}>Discount</Text>
                    <Text style={[styles.discountAmount]}>-USD 5.32</Text>
                </View>
            </View>

            {/* Payment Method */}
            <View style={styles.paymentContainer}>
                <View style={styles.paymentRow}>
                    <PaymentIcon width={hp(3)} height={hp(3)} />
                    <Text style={styles.paymentText}>Payment</Text>
                </View>
                <Text style={styles.paymentAmount}>{price}</Text>
            </View>
        </SafeAreaView>
    );
};

// Styles
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white,
        paddingHorizontal: wp(5),
    },

    headerContainer: {
        marginBottom: hp(2),
    },
    backButton: {
        position: 'absolute',
        left: wp(0),
    },
    backIcon: {
        width: wp(6),
        height: wp(6),
        resizeMode: 'contain',
    },
    screenTitle: {
        fontSize: hp(2.5),
        fontFamily: fonts.UrbanistBold,
        color: colors.black,
        textAlign: 'center',
    },

    bannerContainer: {
        marginBottom: hp(2),
        alignSelf: 'center',
        width: wp(100),
        height: hp(13),
        paddingLeft: wp(0),
        backgroundColor: colors.darkCyan,
        justifyContent: 'space-evenly',
        alignItems: "center",
        flexDirection: 'row',
    },
    bannerText: {
        fontSize: hp(2),
        fontFamily: fonts.UrbanistSemiBold,

    },
    carImage: {
        alignSelf: 'center',
        width: wp(43),
        resizeMode: "contain",
        height: hp(20),
    },

    totalContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginVertical: hp(1.5),
    },
    totalLabel: {
        fontSize: hp(2.8),
        fontFamily: fonts.UrbanistBold,
        color: colors.black,
    },
    totalAmount: {
        fontSize: hp(2.8),
        fontFamily: fonts.UrbanistBold,
        color: colors.black,
    },

    breakdownContainer: {
        marginBottom: hp(3),
    },
    breakdownRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: hp(0.8),
    },
    breakdownText: {
        fontSize: hp(2),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,

    },
    breakdownAmount: {
        fontSize: hp(2),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
    },
    discountText: {
        color: colors.lightGrey,
        marginVertical: hp(0.3),
    },
    discountAmount: {
        color: colors.lightGrey,
        marginVertical: hp(0.3),
    },

    paymentContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: hp(2),
        paddingVertical: hp(1.5),
        borderTopWidth: 1,
        borderColor: colors.extraLightGrey,
    },
    paymentRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    paymentText: {
        fontSize: hp(2),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
        marginLeft: wp(2),
    },
    paymentAmount: {
        fontSize: hp(2.2),
        fontFamily: fonts.UrbanistBold,
        color: colors.black,
    },
});

export default BookingReciept;
