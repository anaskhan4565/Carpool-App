import React, { useState, } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
    Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import colors from '../../../../assets/constants/colors';
import screens from '../../../../assets/constants/screens';
import fonts from '../../../../assets/constants/fonts';

import StarFilledIcon from '../../../../assets/images/StarFilled.svg';
import StarUnfilledIcon from '../../../../assets/images/StarUnfilled.svg';
import PaymentIcon from '../../../../assets/images/PaymentIcon.svg';
import CustomButton from '../../../components/CustomButton';

const TripRatingScreen = ({ route }) => {
    const navigation = useNavigation();
    const [rating, setRating] = useState(0);
    const { paymentAmount, driverImage } = route.params;
    const handleRating = (selectedRating) => {
        setRating(selectedRating);
    };

    const handleDone = () => {
        navigation.navigate(screens.HomePage);
    };

    const renderStar = (position) => {
        const filled = position <= rating;
        return (
            <TouchableOpacity
                key={position}
                onPress={() => handleRating(position)}
                style={styles.starContainer}
            >
                {filled ?
                    <StarFilledIcon width={wp('10%')} height={hp('6%')} /> :
                    <StarUnfilledIcon width={wp('7.8%')} height={hp('6%')} />
                }
            </TouchableOpacity>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.modalContent}>

                <View style={styles.header}>
                    <Text style={styles.title}>Trip complete</Text>
                    <TouchableOpacity
                        style={styles.closeButton}
                        onPress={() => navigation.navigate(screens.HomePage)}
                    >
                        <Text style={styles.closeButtonText}>✕</Text>
                    </TouchableOpacity>
                </View>


                <View style={styles.section}>
                    <View style={styles.paymentRow}>
                        <View style={styles.paymentMethod}>
                            <PaymentIcon width={wp('6%')} height={wp('6%')} style={styles.paymentIcon} />
                            <Text style={styles.paymentText}>Payment with cash</Text>
                        </View>
                        <Text style={styles.paymentAmount}>{paymentAmount}</Text>
                    </View>
                </View>


                <View style={styles.section}>

                    <View style={styles.driverContainer}>
                        <Image
                            source={driverImage}
                            style={styles.driverImage}
                        />
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.ratingQuestion}>How was your ride?</Text>

                    <View style={styles.starsContainer}>
                        {[1, 2, 3, 4, 5].map(position => renderStar(position))}
                    </View>
                </View>
                <View style={styles.buttonContainer}>
                    <CustomButton
                        text={'Done'}
                        onPress={handleDone}
                        style={styles.doneButton}
                    />
                </View>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white,
    },
    modalContent: {
        flex: 1,
        paddingHorizontal: wp('5%'),
        paddingTop: hp('2%'),
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        marginBottom: hp('6%'),
    },
    title: {
        fontSize: hp('2'),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
    },
    closeButton: {
        position: 'absolute',
        right: 0,
        width: wp('10%'),
        height: wp('10%'),
        borderRadius: wp('5%'),
        backgroundColor: "#F1F1F1",
        justifyContent: 'center',
        alignItems: 'center',
    },
    closeButtonText: {
        fontSize: hp('2%'),
        fontFamily: fonts.UrbanistRegular,
        color: colors.darkGray,
    },
    section: {
        marginBottom: hp('3%'),
    },

    paymentRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    paymentMethod: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    paymentText: {
        fontSize: hp('1.8'),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
    },
    paymentAmount: {
        fontSize: hp('1.8'),
        fontFamily: fonts.UrbanistBold,
        color: colors.black,
    },
    driverContainer: {
        alignItems: 'center',
        marginTop: hp('1%'),
    },
    driverImage: {
        width: wp('20%'),
        height: wp('20%'),
        borderRadius: wp('10%'),
    },
    ratingQuestion: {
        fontSize: hp('2'),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
        textAlign: 'center',
        marginTop: hp('1%'),
        marginBottom: hp('2%'),
    },
    starsContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: hp('1%'),
    },
    starContainer: {
        width: wp('15%'),
        height: hp('6%'),
        justifyContent: 'center',
        alignItems: 'center',
    },
    paymentIcon: {
        marginRight: wp('2%'),
    },
    doneButton: {
        backgroundColor: '#00D2FF',
        borderRadius: wp('3%'),
        height: hp('7%'),
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 'auto',
        marginBottom: hp('3%'),
    },
    doneButtonText: {
        color: colors.white,
        fontSize: wp('4.5%'),
        fontWeight: '600',
    },
    buttonContainer: {
        marginTop: 'auto',
        marginBottom: hp('3%'),
    },
});

export default TripRatingScreen; 