import React, { useEffect, useRef, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Image,
    TouchableOpacity,
    Animated
} from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import MessageIcon from '../../assets/images/MessageIcon.svg';
import PhoneIcon from '../../assets/images/PhoneIcon.svg';
import LitBlueIcon from '../../assets/images/LitBlueIcon.svg';
import UnlitBlueIcon from '../../assets/images/UnlitBlueIcon.svg';
import DividerIcon from '../../assets/images/DividerIcon.svg';
import StarIcon from '../../assets/images/StarIcon.png';
import colors from '../../assets/constants/colors';
import fonts from '../../assets/constants/fonts';
import { useNavigation } from '@react-navigation/native';
import screens from '../../assets/constants/screens';
import CustomButton from './CustomButton';
import CancelModal from './CancelModal';

const DriverArrivedModal = ({
    isVisible,
    onClose,
    driverName = "Thomas Webb",
    driverRating = "5.0",
    plateNumber = "L-2323-RF",
    carModel = "Tesla Cybertruck - Steel",
    startLocation = "Maple Leaf Reservoir Park",
    destination = "Apple University Village",
    avatarImage,
    carImage,
    carBadge,
}) => {
    const slideAnimation = useRef(new Animated.Value(0)).current;
    const [showCancelModal, setShowCancelModal] = useState(false);

    useEffect(() => {
        if (isVisible) {
            slideAnimation.setValue(0);
            Animated.spring(slideAnimation, {
                toValue: 1,
                friction: 8,
                tension: 40,
                useNativeDriver: true,
            }).start();
        }
    }, [isVisible]);

    const navigation = useNavigation();
    if (!isVisible) return null;

    const handleCancelPress = () => {
        setShowCancelModal(true);
    };

    const handleYesCancel = () => {
        setShowCancelModal(false);
        navigation.navigate(screens.ReasonForCancellation);
    };

    const handleNoCancel = () => {
        setShowCancelModal(false);
    };

    return (
        <>
            <Animated.View
                style={[
                    styles.modalContainer,
                    {
                        transform: [
                            {
                                translateY: slideAnimation.interpolate({
                                    inputRange: [0, 1],
                                    outputRange: [hp(100), 0]
                                })
                            }
                        ]
                    }
                ]}
            >
                <View style={styles.arrivalBanner}>
                    <Text style={styles.arrivalText}>Your ride has arrived</Text>
                </View>

                <View style={styles.modalContent}>
                    {/* Car Details Section */}
                    <View style={styles.carDetailsContainer}>
                        <View style={styles.carTextContainer}>
                            <Text style={styles.plateNumber}>{plateNumber}</Text>
                            <Text style={styles.carDescription}>{carModel}</Text>
                        </View>
                        <View style={styles.carImageContainer}>
                            <Image source={carImage} style={styles.carIcon} />
                            <View style={styles.eliteBadge}>
                                <Text style={styles.eliteText}>Elite</Text>
                            </View>
                        </View>
                    </View>

                    {/* Driver Details Section */}
                    <View style={styles.driverContainer}>
                        <View style={styles.driverInfo}>
                            <Image
                                source={avatarImage}
                                style={styles.driverImage}
                            />
                            <View>
                                <Text style={styles.driverName}>{driverName}</Text>
                                <View style={styles.ratingContainer}>
                                    <Text style={styles.rating}>{driverRating}</Text>
                                    <Image source={StarIcon} style={styles.starIcon} />
                                    <Text style={styles.topRated}>Top Rated</Text>
                                </View>
                            </View>
                        </View>
                        <View style={styles.actionButtons}>
                            <TouchableOpacity style={styles.messageButton} onPress={() => { navigation.navigate(screens.ChatScreen) }}>
                                <MessageIcon width={wp(10)} height={hp(5)} />
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View style={styles.routeContainer}>
                        <View style={styles.routeItem1}>
                            <LitBlueIcon width={wp(5)} height={hp(2)} />
                            <View>
                                <Text style={styles.routeLabel}>Start Location</Text>
                                <Text style={styles.routeValue}>{startLocation}</Text>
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

                    <View style={styles.buttonContainer}>
                        <CustomButton
                            text="Cancel trip"
                            onPress={handleCancelPress}
                            backgroundColor={"#F1F1F1"}
                            textColor={colors.black}
                        />
                    </View>
                </View>
            </Animated.View>

            {showCancelModal && (
                <CancelModal
                    onYesCancel={handleYesCancel}
                    onNoCancel={handleNoCancel}
                />
            )}
        </>
    );
};

const styles = StyleSheet.create({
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
    },
    arrivalBanner: {
        backgroundColor: colors.darkCyan,
        paddingVertical: hp(1),
        alignItems: 'center',
    },
    arrivalText: {
        color: colors.black,
        fontSize: hp(1.9),
        fontFamily: fonts.UrbanistSemiBold,
    },
    modalContent: {
        padding: wp(5),
        paddingBottom: hp(3),
    },
    driverContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: hp(2),
    },
    driverInfo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    driverImage: {
        width: wp(15),
        height: wp(15),
        borderRadius: wp(7.5),
        marginRight: wp(3),
    },
    driverName: {
        fontSize: hp(2),
        fontFamily: fonts.UrbanistBold,
        color: colors.black,
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    rating: {
        fontSize: hp(1.8),
        fontFamily: fonts.UrbanistMedium,
        color: colors.lightGrey,
        marginRight: wp(1),
    },
    starIcon: {
        width: wp(4),
        height: hp(2),
        resizeMode: 'contain',
        marginRight: wp(2),
    },
    topRated: {
        fontSize: hp(1.6),
        fontFamily: fonts.UrbanistMedium,
        color: colors.darkCyan,
    },
    actionButtons: {
        flexDirection: 'row',
    },
    messageButton: {
        backgroundColor: colors.darkCyan,
        borderRadius: wp(8),
    },
    carDetailsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: hp(2),
    },
    carTextContainer: {},
    plateNumber: {
        fontSize: hp(2.6),
        fontFamily: fonts.UrbanistBold,
        color: colors.black,
    },
    carDescription: {
        fontSize: hp(1.65),
        fontFamily: fonts.UrbanistSemiBold,
        marginTop: hp(0.5),
        color: colors.lightGrey,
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
        borderRadius: wp(2),
        padding: hp(2),
        marginTop: hp(1),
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
        fontSize: hp(1.5),
        fontFamily: fonts.UrbanistSemiBold,
        marginBottom: hp(0.4),
        color: colors.lightGrey,
        marginLeft: wp(2),
    },
    routeValue: {
        fontSize: hp(1.9),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
        marginLeft: wp(2),
    },
    buttonContainer: {
        alignItems: 'center',
        marginTop: hp(3),
    },
});

export default DriverArrivedModal; 