import React, { useState, useEffect, useRef } from 'react';
import {
    View,
    StyleSheet,
    TouchableOpacity,
    Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

import colors from '../../../../assets/constants/colors';
import LeftArrowIcon from '../../../../assets/images/LeftArrowIcon.svg';

import TierSelectionModal from '../../../components/TierSelectionModal';
import DriverSearchModal from '../../../components/DriverSearchModal';
import DriverWaitModal from '../../../components/DriverWaitModal';
import DriverArrivedModal from '../../../components/DriverArrivedModal';
import RideInProgressModal from '../../../components/RideInProgressModal';
import CarElite from '../../../../assets/images/CarElite.png';
import DriverImage from '../../../../assets/images/DriverImage.png';
import MapScreen from './MapScreen';
const tiers = [
    {
        id: 'Economic',
        name: 'Economic',
        imagePath: require('../../../../assets/images/EconomicCar.png'),
        people: 2,
        time: '10:30 am',
        distance: '8 min away',
        price: '$12.38'
    },
    {
        id: 'Voyager',
        name: 'Voyager',
        imagePath: require('../../../../assets/images/VoyagerCar.png'),
        people: 4,
        time: '10:32 am',
        distance: '10 min away',
        price: '$15.02'
    },
    {
        id: 'Elite',
        name: 'Elite',
        imagePath: require('../../../../assets/images/EliteCarNoBadge.png'),
        people: 6,
        time: '10:40 am',
        distance: '18 min away',
        price: '$25.00'
    }
];

const ChooseTier = () => {
    const navigation = useNavigation();
    const route = useRoute();
    const [selectedTier, setSelectedTier] = useState('Elite');
    const [currentModal, setCurrentModal] = useState(null);
    const timeoutRef = useRef(null);

    const destination = route.params?.destination || "Apple University Village";
    const startLocation = "Maple Leaf Reservoir Park";

    const driverDetails = {
        name: "Thomas Webb",
        rating: "5.0",
        isTopRated: true,
        carModel: "Tesla Cybertruck",
        carColor: "Steel",
        plateNumber: "L-2323-RF",
        arrivalTime: "6 mins",
        avatarImage: DriverImage,
        carImage: CarElite,
        carBadge: "Elite",
        paymentAmount: "$25.00",
        startLocation: startLocation,
        destination: destination,
        fullCarModel: "Tesla Cybertruck - Steel",
        onChangeDestination: () => {/* Handle destination change */ },
        onShareRide: () => {/* Handle share ride */ }
    };

    // Clear any active timeouts when component unmounts
    useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
                timeoutRef.current = null;
            }
        };
    }, []);

    // Effect to watch for navigation events and clear timeouts
    useEffect(() => {
        const unsubscribeFocus = navigation.addListener('focus', () => {
            // Reset state if returning to this screen
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
                timeoutRef.current = null;
            }
        });

        const unsubscribeBlur = navigation.addListener('blur', () => {
            // Clear timers when navigating away
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
                timeoutRef.current = null;
            }
        });

        return () => {
            unsubscribeFocus();
            unsubscribeBlur();
        };
    }, [navigation]);

    const handleModalTransition = (nextModal, delay) => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
        }

        timeoutRef.current = setTimeout(() => {
            setCurrentModal(nextModal);
        }, delay);
    };

    const handleSelectTier = (tierId) => {
        setSelectedTier(tierId);
    };

    const handleChooseTier = () => {
        setCurrentModal('search');
        handleModalTransition('wait', 6000);
    };

    const handleCancelTrip = () => {
        // Clear any pending modal transitions
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
        }
        setCurrentModal(null);
    };

    useEffect(() => {
        switch (currentModal) {
            case 'wait':
                    handleModalTransition('arrived', 6000);
                break;
            case 'arrived':
                handleModalTransition('inProgress', 6000);
                break;
            case null:
                // If modal is closed, ensure timer is cleared
                if (timeoutRef.current) {
                    clearTimeout(timeoutRef.current);
                    timeoutRef.current = null;
                }
                break;
        }
    }, [currentModal]);

    const getCurrentModalComponent = () => {
        switch (currentModal) {
            case 'search':
                return (
                    <DriverSearchModal
                        startLocation={driverDetails.startLocation}
                        destination={driverDetails.destination}
                        onCancelTrip={handleCancelTrip}
                    />
                );
            case 'wait':
                return (
                    <DriverWaitModal
                        isVisible={currentModal === 'wait'}
                        onClose={handleCancelTrip}
                        {...driverDetails}
                    />
                );
            case 'arrived':
                return (
                    <DriverArrivedModal
                        isVisible={currentModal === 'arrived'}
                        onClose={() => {
                            // Clear any pending transitions
                            if (timeoutRef.current) {
                                clearTimeout(timeoutRef.current);
                                timeoutRef.current = null;
                            }
                            setCurrentModal('inProgress');
                        }}
                        {...driverDetails}
                    />
                );
            case 'inProgress':
                return (
                    <RideInProgressModal
                        isVisible={currentModal === 'inProgress'}
                        onClose={() => {
                            // Clear any pending transitions
                            if (timeoutRef.current) {
                                clearTimeout(timeoutRef.current);
                                timeoutRef.current = null;
                            }
                            setCurrentModal(null);
                        }}
                        {...driverDetails}
                    />
                );
            default:
                return (
                    <TierSelectionModal
                        tiers={tiers}
                        selectedTier={selectedTier}
                        onSelectTier={handleSelectTier}
                        onChooseTier={handleChooseTier}
                    />
                );
        }
    };

    return (
        <View style={styles.container}>
            <View style={[styles.header, { position: 'absolute', top: hp(5), left: 0, right: 0, zIndex: 9999 }]}>
                <TouchableOpacity
                    onPress={() => {
                        if (currentModal) {
                            handleCancelTrip();
                        } else {
                            navigation.goBack();
                        }
                    }}
                    style={styles.backButton}
                >
                    <LeftArrowIcon width={wp(11)} height={hp(6)} />
                </TouchableOpacity>
                <View style={styles.placeholder} />
            </View>
            <MapScreen />
            {getCurrentModalComponent()}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: Platform.OS === 'ios' ? hp(1) : hp(-2),
        marginBottom: hp(2),
        marginLeft: wp(2),
    },
    backButton: {
        padding: wp(2),
    },
    placeholder: {
        width: wp(10),
    },
});

export default ChooseTier;