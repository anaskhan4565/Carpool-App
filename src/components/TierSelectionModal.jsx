import React, { useEffect, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
    Platform,
    Animated
} from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

// Constants
import colors from '../../assets/constants/colors';
import fonts from '../../assets/constants/fonts';

// Components
import CustomButton from './CustomButton';
import PaymentIcon from '../../assets/images/PaymentIcon.svg';

const TierSelectionModal = ({ selectedTier, onSelectTier, onChooseTier, tiers }) => {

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
            <View style={styles.tiersContainer}>
                {tiers.map((tier) => (
                    <TouchableOpacity
                        key={tier.id}
                        style={[
                            styles.tierCard,
                            selectedTier === tier.id && styles.selectedTierCard
                        ]}
                        onPress={() => onSelectTier(tier.id)}
                    >
                        <View style={styles.tierLeftContent}>
                            <Image
                                source={tier.imagePath}
                                style={styles.carImage}
                            />
                        </View>

                        <View style={styles.tierMiddleContent}>
                            <View style={styles.tierNameRow}>
                                <Text style={styles.tierName}>{tier.name}</Text>
                                <Text style={styles.peopleCount}>{tier.people}</Text>
                            </View>
                            <Text style={styles.arrivalTime}>
                                {tier.time} | <Text style={styles.arrivalTime2}>{tier.distance}</Text>
                            </Text>
                        </View>

                        <View style={styles.tierRightContent}>
                            <Text style={styles.tierPrice}>{tier.price}</Text>
                        </View>
                    </TouchableOpacity>
                ))}
            </View>

            <View style={styles.paymentContainer}>
                <PaymentIcon width={wp(6)} height={wp(6)} style={styles.paymentIcon} />
                <Text style={styles.paymentText}>Payment with cash</Text>
            </View>

            <View style={styles.buttonContainer}>
                <CustomButton
                    text={`Choose ${selectedTier}`}
                    onPress={onChooseTier}
                    backgroundColor={colors.cyan}
                />
            </View>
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
        // shadowColor: '#000',
        // shadowOffset: { width: 0, height: -2 },
        // shadowOpacity: 0.1,
        // shadowRadius: 4,
        // elevation: 5,
    },
    tiersContainer: {
        marginBottom: hp(2),
    },
    tierCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: wp(4),
        // marginBottom: hp(2),
        borderRadius: wp(3),
        backgroundColor: colors.white,
        borderWidth: 1,
        borderColor: 'transparent',
        // shadowColor: colors.black,
        // shadowOffset: { width: 0, height: 2 },
        // shadowOpacity: 0.1,
        // shadowRadius: 4,
        // elevation: 2,
    },
    selectedTierCard: {
        borderWidth: 1,
        borderColor: colors.darkCyan,
        backgroundColor: "#04CFD933"
    },
    tierLeftContent: {
        width: wp(20),
        alignItems: 'center',

        justifyContent: 'center',
    },
    carImage: {
        width: wp(15),
        height: hp(6),
        resizeMode: 'contain',
    },
    tierMiddleContent: {
        flex: 1,
        marginLeft: wp(3),
    },
    tierNameRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    tierName: {
        fontSize: hp(2),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
        marginRight: wp(2),
    },
    peopleCount: {
        fontSize: hp(1.8),
        fontFamily: fonts.UrbanistRegular,
        color: colors.lightGrey,
    },
    arrivalTime: {
        fontSize: hp(1.5),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
        marginTop: hp(0.5),
    },
    arrivalTime2: {
        fontSize: hp(1.5),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.lightGrey,
        marginTop: hp(0.5),
    },
    tierRightContent: {
        alignItems: 'flex-end',
        justifyContent: 'center',
    },
    tierPrice: {
        fontSize: hp(2.2),
        fontFamily: fonts.UrbanistBold,
        color: colors.black,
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
        marginBottom: hp(1),
    },
});

export default TierSelectionModal; 