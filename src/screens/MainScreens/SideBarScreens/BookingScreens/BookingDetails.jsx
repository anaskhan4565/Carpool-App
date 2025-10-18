import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Image
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useNavigation } from '@react-navigation/native';


import Map from '../../../../../assets/images/Map.svg';
import ReceiptIcon from '../../../../../assets/images/ReceiptIcon.svg';
import PaymentIcon from '../../../../../assets/images/PaymentIcon.svg';
import DriverIcon from '../../../../../assets/images/DriverIcon.png';
import LitBlueIcon from '../../../../../assets/images/LitBlueIcon.svg';
import UnlitBlueIcon from '../../../../../assets/images/UnlitBlueIcon.svg';
import LeftArrowIcon from '../../../../../assets/images/LeftArrowIcon.svg';
import DividerIcon from '../../../../../assets/images/DividerIcon.svg';
import colors from '../../../../../assets/constants/colors';
import fonts from '../../../../../assets/constants/fonts';
import screens from '../../../../../assets/constants/screens';

const BookingDetails = ({ route }) => {
    const navigation = useNavigation();
    const { location, destination, date, price, driver, paymentMethod } = route.params;

    return (
        <SafeAreaView style={styles.container}>

            <View style={styles.titleContainer}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <LeftArrowIcon style={styles.backIcon} />
                </TouchableOpacity>
                <Text style={styles.screenTitle}>Bookings</Text>
            </View>


            <View style={styles.mapContainer}>
                <Map width={'100%'} height={hp(20)} />
            </View>


            <View style={styles.rideDetails}>
                <View>
                    <Text style={styles.rideTitle}>Elite ride with {driver}</Text>
                    <Text style={styles.rideDate}>{date}</Text>
                </View>
                <Image source={DriverIcon} style={styles.driverIcon} />     
            </View>


            <View style={styles.paymentContainer}>
                <View style={styles.paymentRow}>
                    <PaymentIcon width={hp(3)} height={hp(3)} />
                    <Text style={styles.paymentText}>Payment with {paymentMethod}</Text>
                </View>
                <Text style={styles.priceText}>{price}</Text>
            </View>


            <TouchableOpacity style={styles.receiptButton} onPress={() => navigation.navigate(screens.BookingReciept, { price: price })}>
                <ReceiptIcon width={hp(3)} height={hp(3)} />
                <Text style={styles.receiptText}>Generate receipt</Text>
            </TouchableOpacity>


            <View style={styles.routeContainer}>
                <View style={styles.routeItem1}>
                    <LitBlueIcon width={wp(5)} height={hp(2)} />
                    <View style={styles.routContainer}>
                        <Text style={styles.routeLabel}>Start Location</Text>
                        <Text style={styles.routeValue}>{location}</Text>
                    </View>
                </View>
                <DividerIcon width={wp(5)} height={hp(5)} />
                <View style={styles.routeItem2}>
                    <UnlitBlueIcon width={wp(5)} height={hp(2)} />
                    <View>
                        <Text style={styles.routeLabel}>Your Destination</Text>
                        <Text style={styles.routeValue}>{destination}</Text>
                    </View>
                </View>
            </View>


            <TouchableOpacity onPress={() => navigation.navigate(screens.BookingHelp)}>
                <Text style={styles.helpText}>Need help?</Text>
            </TouchableOpacity>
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

    titleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        marginTop: Platform.OS === 'ios' ? hp(4) : hp(6),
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

    mapContainer: {
        marginTop: hp(2),
        borderRadius: wp(3),
        overflow: 'hidden',
    },

    rideDetails: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: hp(2),
    },
    rideTitle: {
        fontSize: hp(2),
        fontFamily: fonts.UrbanistBold,
        color: colors.black,
    },
    rideDate: {
        fontSize: hp(1.8),
        fontFamily: fonts.UrbanistRegular,
        color: colors.lightGrey,
    },

    paymentContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: hp(2),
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
    priceText: {
        fontSize: hp(2.2),
        fontFamily: fonts.UrbanistBold,
        color: colors.black,
    },

    receiptButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: hp(1.5),
        paddingHorizontal: wp(5),
        borderRadius: wp(2),
        marginTop: hp(3),
        height: hp(7.3),
        backgroundColor: '#F1F1F1',
        width: '100%',
    },
    receiptText: {
        fontSize: hp(2),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
        marginLeft: wp(2),
    },

     routeContainer: {
         borderRadius: wp(2),
         padding: hp(2),
         marginTop: hp(2),
     },
     routeItem1: {
         flexDirection: 'row',
         alignItems: 'center',
         marginBottom: hp(1),
         top: hp(1),
     },
     routeItem2: {
         flexDirection: 'row',
         alignItems: 'center',
         bottom: hp(0.2),
     },
 
     routeLabel: {
         fontSize: 12,
         fontFamily: fonts.UrbanistSemiBold,
         marginBottom: hp(0.4),
         color: colors.lightGrey,
         marginLeft: wp(2),
         marginTop: hp(-0.5),
     },
     routeValue: {
         fontSize: hp(1.9),
         fontFamily: fonts.UrbanistSemiBold,
         color: colors.black,
         marginLeft: wp(2),
 
     },

    helpText: {
        fontSize: hp(2),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.red,
        textAlign: 'center',
        marginTop: hp(4),
    },
    driverIcon: {
        width: wp(13),
        height: hp(6),
        resizeMode: 'contain',
    },
});

export default BookingDetails;
