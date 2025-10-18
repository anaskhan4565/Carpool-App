import React, { useEffect, useRef, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Image,
    TouchableOpacity,
    Animated,
    Platform
} from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import SettingsGrey from '../../assets/images/SettingsGrey.svg';
import MessageGrey from '../../assets/images/MessageGrey.svg';
import ShareIcon from '../../assets/images/ShareIcon.svg';
import CancelRide from '../../assets/images/CancelRide.svg';
import GalleryIcon from '../../assets/images/GalleryIcon.svg';
import PaymentIcon from '../../assets/images/PaymentIcon.svg';
import RightArrow from '../../assets/images/RightArrow.svg';
import UnlitBlueIcon from '../../assets/images/UnlitBlueIcon.svg';
import colors from '../../assets/constants/colors';
import fonts from '../../assets/constants/fonts';
import { useNavigation } from '@react-navigation/native';
import screens from '../../assets/constants/screens';
import { InteractionManager } from 'react-native';

const RideInProgressModal = ({
    isVisible,
    onClose,
    driverName = "Thomas Webb",
    plateNumber = "L-2323-RF",
    carModel = "Tesla Cybertruck - Steel",
    destination = "Apple University Village",
    avatarImage,
    paymentMethod = "cash",
    paymentAmount,
    onChangeDestination,
    onShareRide,
}) => {
    const navigation = useNavigation();
    const slideAnimation = useRef(new Animated.Value(hp(100))).current;
    const [isExiting, setIsExiting] = useState(false);
    const [timer] = useState(3);

    useEffect(() => {
        if (isVisible) {
            Animated.timing(slideAnimation, {
                toValue: 0,
                duration: 300,
                useNativeDriver: true,
            }).start();
        }
    }, [isVisible]);

    useEffect(() => {
        if (!isVisible) return;

        const task = InteractionManager.runAfterInteractions(() => {
            setTimeout(() => {
                handleNavigation();
            }, 3000);
        });

        return () => task.cancel();
    }, [isVisible]);

    const handleNavigation = () => {
        navigation.navigate(screens.TripRating, {
            paymentAmount,
            driverImage: avatarImage,
        });
        handleClose();
    };

    const handleClose = () => {
        setIsExiting(true);
        Animated.timing(slideAnimation, {
            toValue: hp(100),
            duration: 300,
            useNativeDriver: true,
        }).start(() => {
            setIsExiting(false);
            onClose();
        });
    };

    if (!isVisible && !isExiting) return null;

    return (
        <Animated.View
            style={[
                styles.modalContainer,
                { transform: [{ translateY: slideAnimation }] }
            ]}
        >
            <View style={styles.carDetailsContainer}>
                <Text style={styles.drivingText}>
                    Driving to destination
                </Text>
                <View style={styles.carInfo}>
                    <Text style={styles.carModel}>{carModel}</Text>
                    <Text style={styles.plateNumber}>{plateNumber}</Text>
                </View>
            </View>

            <View style={styles.driverActionsContainer}>
                <Image
                    source={avatarImage}
                    style={styles.driverImage}
                />
                <View style={styles.actionButtons}>
                    <TouchableOpacity
                        style={styles.actionButton}
                        onPress={() => navigation.navigate(screens.ChatScreen)}
                    >
                        <MessageGrey width={wp(6.5)} height={hp(3.2)} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.actionButton}>
                        <SettingsGrey width={wp(6.5)} height={hp(3.2)} />
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.sectionContainer}>
                <View style={styles.sectionRow}>
                    <View style={styles.destinationInfo}>
                        <View style={styles.destinationRow}>
                            <UnlitBlueIcon width={wp(5)} height={hp(2.5)} style={styles.destinationDot} />
                            <Text style={styles.destinationLabel}>{destination}</Text>
                        </View>
                        <TouchableOpacity onPress={onChangeDestination}>
                            <Text style={styles.changeText}>Change destination</Text>
                        </TouchableOpacity>
                    </View>
                    <TouchableOpacity>
                        <RightArrow width={wp(4)} height={hp(2)} />
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.sectionContainer}>
                <View style={styles.sectionRow}>
                    <PaymentIcon width={wp(6.5)} height={hp(3)} />
                    <Text style={styles.paymentText}>Payment with {paymentMethod}</Text>
                    <Text style={styles.paymentAmount}>{paymentAmount}</Text>
                </View>
            </View>

            <TouchableOpacity
                style={styles.actionRow}
                onPress={onShareRide}
            >
                <ShareIcon width={wp(6)} height={hp(3)} />
                <Text style={styles.actionText}>Share ride details</Text>
                <RightArrow width={wp(4)} height={hp(2)} />
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.actionRow}
                onPress={handleClose}
            >
                <CancelRide width={wp(6)} height={hp(3)} />
                <Text style={styles.actionText}>Cancel ride</Text>
                <RightArrow width={wp(4)} height={hp(2)} />
            </TouchableOpacity>

        </Animated.View>
    );
};

const styles = StyleSheet.create({
    modalContainer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: colors.white,
        paddingHorizontal: wp(5),
        paddingTop: hp(3),
        paddingBottom: Platform.OS === 'ios' ? hp(4) : hp(3),
        borderTopLeftRadius: wp(4),
        borderTopRightRadius: wp(4),
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 5,
    },
    drivingText: {
        fontSize: hp(2.3),
        fontFamily: fonts.UrbanistBold,
        color: colors.black,
        marginBottom: hp(1.5),
        marginTop: hp(1.5),
    },
    carDetailsContainer: {
        justifyContent: 'space-between',
        paddingBottom: hp(2),
        borderBottomWidth: 2,
        borderBottomColor: colors.textInputGrey,
    },
    carInfo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    carModel: {
        fontSize: hp(1.8),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.lightGrey,
    },
    plateNumber: {
        fontSize: hp(2.1),
        fontFamily: fonts.UrbanistBold,
        color: colors.black,
        marginTop: hp(0.5),
    },
    driverActionsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: hp(1),
        borderBottomWidth: 2,
        borderBottomColor: colors.textInputGrey,
    },
    driverImage: {
        width: wp(14),
        height: hp(8),
        borderRadius: wp(6),
        resizeMode: 'contain',
    },
    actionButtons: {
        flexDirection: 'row',
    },
    actionButton: {
        marginLeft: wp(4),
        backgroundColor: "#F1F1F1",
        borderRadius: wp(20),
        padding: wp(4.2),
    },
    sectionContainer: {
        paddingVertical: hp(2),
        borderBottomWidth: 2,
        borderBottomColor: colors.textInputGrey,
    },
    sectionRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    destinationRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    destinationInfo: {
        flex: 1,
    },
    destinationLabel: {
        fontSize: hp(2),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
        marginLeft: wp(2),
    },
    changeText: {
        fontSize: hp(1.4),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.lightGrey,
        marginTop: hp(0.5),
        marginLeft: wp(7),
    },
    paymentText: {
        flex: 1,
        fontSize: hp(1.8),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
        marginLeft: wp(2),
    },
    paymentAmount: {
        fontSize: hp(1.8),
        fontFamily: fonts.UrbanistBold,
        color: colors.black,
    },
    actionRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: hp(2),
    },
    actionText: {
        flex: 1,
        marginLeft: wp(3),
        fontSize: hp(1.8),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.lightGrey,
    },
});

export default RideInProgressModal;