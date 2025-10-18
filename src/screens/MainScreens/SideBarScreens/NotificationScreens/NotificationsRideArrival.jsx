import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute } from '@react-navigation/native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

import TitleHeader from '../../../../components/TitleHeader';
import CarElite from '../../../../../assets/images/CarElite.png';
import MessageIcon from '../../../../../assets/images/MessageIcon.svg';
import PhoneIcon from '../../../../../assets/images/PhoneIcon.svg';
import DriverIcon from '../../../../../assets/images/DriverIcon.svg';
import LitBlueIcon from '../../../../../assets/images/LitBlueIcon.svg';
import UnlitBlueIcon from '../../../../../assets/images/UnlitBlueIcon.svg';
import DividerIcon from '../../../../../assets/images/DividerIcon.svg';
import StarIcon from '../../../../../assets/images/StarIcon.png';

import colors from '../../../../../assets/constants/colors';
import fonts from '../../../../../assets/constants/fonts';

const NotificationsRideArrival = () => {
    const route = useRoute();
    const {
        driverName = "Thomas Webb",
        driverRating = "5.0",
        plateNumber = "L-2323-RF",
        carModel = "Tesla Cybertruck - Steel",
        startLocation = "Maple Leaf Reservoir Park",
        destination = "Apple University Village",
        carImage = CarElite,
        carBadge = "Elite",
    } = route.params || {};

    return (
        <SafeAreaView style={styles.container}>
            <TitleHeader title="Notifications" />

            <Text style={styles.header}>Your ride has arrived</Text>

            <View style={styles.driverContainer}>
                <View style={styles.driverInfo}>
                    <DriverIcon width={wp(15)} height={hp(7)} />
                    <View>
                        <Text style={styles.driverName}>{driverName}</Text>
                        <View style={styles.ratingContainer}>
                            <Text style={styles.rating}>{driverRating.toString()}</Text>
                            <Image source={StarIcon} style={styles.starIcon} />
                        </View>
                    </View>
                </View>
                <View style={styles.actionButtons}>
                    <TouchableOpacity style={styles.iconButton}>
                        <PhoneIcon width={wp(10)} height={hp(6)} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.iconButton}>
                        <MessageIcon width={wp(10)} height={hp(6)} />
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.carDetailsContainer}>
                <View style={styles.carTextContainer}>
                    <Text style={styles.plateNumber}>{plateNumber.toString()}</Text>
                    <Text style={styles.carDescription}>{carModel.toString()}</Text>
                </View>

                <View style={styles.carImageContainer}>
                            <Image source={carImage} style={styles.carIcon} />
                            <View style={styles.eliteBadge}>
                                <Text style={styles.eliteText}>{carBadge}</Text>
                            </View>
                        </View>
            </View>

            <View style={styles.routeContainer}>
                <View style={styles.routeItem1}>
                    <LitBlueIcon width={wp(5)} height={hp(2)} />
                    <View>
                        <Text style={styles.routeLabel}>Start Location</Text>
                        <Text style={styles.routeValue}>{startLocation.toString()}</Text>
                    </View>
                </View>
                <DividerIcon width={wp(5)} height={hp(5)} />
                <View style={styles.routeItem2}>
                    <UnlitBlueIcon width={wp(5)} height={hp(2)} />
                    <View>
                        <Text style={styles.routeLabel}>Your Destination</Text>
                        <Text style={styles.routeValue}>{destination.toString()}</Text>
                    </View>
                </View>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white,
        paddingHorizontal: wp(5),
    },
    header: {
        fontSize: hp(2.5),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
        marginVertical: hp(2),
    },
    driverContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: hp(2),
    },
    starIcon: {
        width: wp(4),
        height: hp(3),
        resizeMode: 'contain',
    },
    driverInfo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    driverName: {
        fontSize: hp(2),
        fontFamily: fonts.UrbanistBold,
        color: colors.black,
        marginLeft: wp(2),
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginLeft: wp(2),
    },
    rating: {
        fontSize: hp(1.8),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
        marginRight: wp(1),
    },
    actionButtons: {
        flexDirection: 'row',
    },
    iconButton: {
        marginLeft: wp(3.5),
    },
    carDetailsContainer: {
        alignItems: 'center',
        justifyContent: 'space-between',
        flexDirection: 'row',
    },
    plateNumber: {
        fontSize: hp(2.6),
        fontFamily: fonts.UrbanistBold,
        color: colors.black,
        marginLeft: wp(1.5),
    },
    carIcon: {
        width: wp(25),
        height: hp(10),
        resizeMode: 'contain',
        marginBottom: hp(2),
    },
    carDescription: {
        fontSize: hp(1.65),
        fontFamily: fonts.UrbanistSemiBold,
        marginTop: hp(1),
        color: colors.lightGrey,
        marginLeft: wp(1.5),
    },
    carTextContainer: {
    },
    carImageContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        position: 'relative',
    },
    carIcon: {
        width: wp(25),
        height: hp(10),
        resizeMode: 'contain',
    },
    eliteBadge: {
        backgroundColor: colors.darkCyan,
        borderRadius: wp(2.5),
        paddingHorizontal: wp(3),
        paddingVertical: hp(0.5),
        position: 'absolute',
        right: wp(5.5),
        bottom: hp(0.4),
    },
    eliteText: {
        fontSize: hp(1.8),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.white,
    },
    routeContainer: {
        backgroundColor: colors.textInputGrey,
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
});

export default NotificationsRideArrival;
