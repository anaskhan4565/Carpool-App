import React, { useState, useEffect, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Platform,
    Animated,
    TouchableOpacity
} from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useNavigation } from '@react-navigation/native';

// Constants
import colors from '../../assets/constants/colors';
import fonts from '../../assets/constants/fonts';
import screens from '../../assets/constants/screens';

// Components
import CustomButton from './CustomButton';
import CancelModal from './CancelModal';
import PaymentIcon from '../../assets/images/PaymentIcon.svg';

import LitBlueIcon from '../../assets/images/LitBlueIcon.svg';
import UnlitBlueIcon from '../../assets/images/UnlitBlueIcon.svg';
import DividerIcon from '../../assets/images/DividerIcon.svg';

const DriverSearchModal = ({ visible = true, onClose, startLocation = "Current Location", destination = "Destination" }) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [showCancelModal, setShowCancelModal] = useState(false);
    const dotCount = 7;
    const slideAnimation = useRef(new Animated.Value(hp(100))).current;
    const navigation = useNavigation();

    useEffect(() => {
        if (visible) {
            Animated.timing(slideAnimation, {
                toValue: 0,
                duration: 300,
                useNativeDriver: true,
            }).start();
        } else {
            Animated.timing(slideAnimation, {
                toValue: hp(100),
                duration: 300,
                useNativeDriver: true,
            }).start();
        }
    }, [visible]);

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex(prevIndex => (prevIndex + 1) % dotCount);
        }, 400);

        return () => clearInterval(interval);
    }, []);

    const handleCancelPress = () => {
        setShowCancelModal(true);
    };

    const handleYesCancel = () => {
        setShowCancelModal(false);
        if (onClose) onClose();
        navigation.navigate(screens.ReasonForCancellation);
    };

    const handleNoCancel = () => {
        setShowCancelModal(false);
    };

    if (!visible) return null;

    return (
        <>
            <Animated.View
                style={[
                    styles.modalContainer,
                    { transform: [{ translateY: slideAnimation }] }
                ]}
            >
                <View style={styles.modalContainer}>
                    <Text style={styles.lookingText}>Looking for a driver</Text>
                    <Text style={styles.subtitleText}>
                        Hang back and relax while we find a driver for you
                    </Text>

                    <View style={styles.progressContainer}>
                        {Array(dotCount).fill().map((_, index) => (
                            <View
                                key={index}
                                style={[
                                    styles.progressDot,
                                    index === activeIndex ? styles.activeDot : null
                                ]}
                            />
                        ))}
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

                    <TouchableOpacity style={styles.paymentContainer} onPress={() => { navigation.navigate(screens.WalletMain) }}>
                        <PaymentIcon width={wp(6)} height={wp(6)} style={styles.paymentIcon} />
                        <Text style={styles.paymentText}>Payment with cash</Text>
                    </TouchableOpacity>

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
        alignItems: 'center',
    },
    lookingText: {
        fontSize: hp(2.4),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
        marginBottom: hp(1),
    },
    subtitleText: {
        fontSize: hp(1.8),
        fontFamily: fonts.UrbanistRegular,
        color: colors.lightGrey,
        textAlign: 'center',
        marginBottom: hp(3),
    },
    progressContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: hp(3),
        marginTop: hp(1),
        width: '100%',
    },
    progressDot: {
        width: wp(10),
        height: hp(1.1),
        backgroundColor: '#E0E0E0',
        borderRadius: 4,
        marginHorizontal: wp(0.5),
    },
    activeDot: {
        backgroundColor: colors.darkCyan,
    },
    routeContainer: {
        width: '100%',
        backgroundColor: colors.white,
        borderRadius: wp(3),
        padding: hp(2),
        marginBottom: hp(3),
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
    paymentContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: hp(3),
    },
    paymentIcon: {
        marginRight: wp(2),
    },
    paymentText: {
        fontSize: hp(1.8),
        fontFamily: fonts.UrbanistRegular,
        color: colors.black,
    },
    buttonContainer: {
        width: '100%',
        alignSelf: 'center',
        marginBottom: hp(2),
    },
});

export default DriverSearchModal; 