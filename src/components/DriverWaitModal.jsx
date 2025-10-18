import React, { useEffect, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Image,
    TouchableOpacity,
    Animated

} from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { SafeAreaView } from 'react-native-safe-area-context';
import MessageIcon from '../../assets/images/MessageIcon.svg';
import colors from '../../assets/constants/colors';
import fonts from '../../assets/constants/fonts';
import { useNavigation } from '@react-navigation/native';
import screens from '../../assets/constants/screens';

const DriverWaitModal = ({
    isVisible,
    onClose,
    name,
    rating,
    isTopRated,
    carModel,
    carColor,
    plateNumber,
    arrivalTime,
    avatarImage,
}) => {
    if (!isVisible) return null;
    const navigation = useNavigation();
    const slideAnimation = useRef(new Animated.Value(hp(100))).current;
    useEffect(() => {
        Animated.timing(slideAnimation, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
        }).start();
    }, []);


    return (

        <Animated.View
            style={[
                styles.modalContainer,
                { transform: [{ translateY: slideAnimation }] }
            ]}
        >


            <View style={styles.modalContainer}>
                <View style={styles.arrivalBanner}>
                    <Text style={styles.arrivalText}>Driver arriving in {arrivalTime}</Text>
                </View>

                <View style={styles.driverCard}>
                    <View style={styles.plateContainer}>
                        <Text style={styles.plateNumber}>{plateNumber}</Text>
                        <Text style={styles.carDetails}>{carModel} - {carColor}</Text>
                    </View>

                    <View style={styles.driverInfoContainer}>
                        <View style={styles.driverProfile}>
                            <Image
                                source={avatarImage}
                                style={styles.driverImage}
                            />
                            <View style={styles.driverDetails}>
                                <Text style={styles.driverName}>{name}</Text>
                                <View style={styles.ratingContainer}>
                                    <Text style={styles.rating}>{rating}</Text>
                                    <Text style={styles.star}>★</Text>
                                    {isTopRated && <Text style={styles.topRated}>Top Rated</Text>}
                                </View>
                            </View>
                        </View>

                        <TouchableOpacity style={styles.chatButton} onPress={() => navigation.navigate(screens.ChatScreen)}>
                            <MessageIcon width={wp(10)} height={hp(5)} />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>

        </Animated.View>
    );
};



const styles = StyleSheet.create({
    // modalOverlay: {
    //     position: 'absolute',
    //     bottom: 0,
    //     left: 0,
    //     right: 0,
    //     backgroundColor: 'transparent',
    //     zIndex: 1000,
    //     paddingBottom: hp(1),
    // },
    modalContainer: {
        backgroundColor: colors.white,
        borderTopLeftRadius: wp(8),
        borderTopRightRadius: wp(8),
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        // shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: -3,
        },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 5,
        paddingBottom: hp(2),
    },
    arrivalBanner: {
        backgroundColor: colors.darkCyan,
        paddingVertical: hp(1),
        alignItems: 'center',
    },
    arrivalBanner: {
        backgroundColor: colors.darkCyan,
        paddingVertical: hp(1.5),
        alignItems: 'center',
        // borderTopLeftRadius: wp(8),
        // borderTopRightRadius: wp(8),
        width: wp(100),
    },
    arrivalText: {
        color: colors.black,
        fontSize: hp(1.9),
        fontWeight: '600',
        fontFamily: fonts.UrbanistSemiBold,
    },
    driverCard: {
        backgroundColor: colors.white,
        paddingVertical: hp(2),
        paddingHorizontal: wp(5),
        paddingBottom: hp(4),
    },
    plateContainer: {
        marginBottom: hp(2),
    },
    plateNumber: {
        fontSize: hp(2.6),
        fontWeight: 'bold',
        fontFamily: fonts.UrbanistBold,
        color: colors.black,
        marginBottom: hp(0.5),
    },
    carDetails: {
        fontSize: hp(1.6),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.lightGrey,
    },
    driverInfoContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderColor: colors.lightPurple || '#E6E6FA',
        borderRadius: wp(4),
        padding: wp(3),
    },
    driverProfile: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    driverImage: {
        width: wp(15),
        height: wp(15),
        borderRadius: wp(7.5),
        marginRight: wp(3),
    },
    driverDetails: {
        justifyContent: 'center',
    },
    driverName: {
        fontSize: hp(1.9),
        fontWeight: '600',
        fontFamily: fonts.UrbanistBold,
        color: colors.black,
        marginBottom: hp(0.5),
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    rating: {
        fontSize: hp(1.6),
        fontWeight: '600',
        fontFamily: fonts.UrbanistMedium,
        color: colors.lightGrey,
        marginRight: wp(1),
    },
    star: {
        fontSize: wp(4),
        color: colors.gold || '#FFD700',
        marginRight: wp(2),
    },
    topRated: {
        fontSize: hp(1.6),
        fontFamily: fonts.UrbanistMedium,
        color: colors.darkCyan,
    },
    chatButton: {
        borderRadius: wp(8),

    },
});

export default DriverWaitModal;
