import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
// Import TierSelectionModal like in the ChooseTier file

import TierSelectionModal from '../../../components/TierSelectionModal';
import ReservationSettingsModal from '../../../components/ReservationSettingsModal';
import MapScreen from './MapScreen';
import LeftArrowIcon from '../../../../assets/images/LeftArrowIcon.svg';
const ReserveChoosetier = () => {
    const navigation = useNavigation();
    const [showTierModal, setShowTierModal] = useState(true);
    const [showReservationSettingsModal, setShowReservationSettingsModal] = useState(false);
    const [selectedTier, setSelectedTier] = useState('Elite');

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

    const handleSelectTier = (tierId) => {
        setSelectedTier(tierId);
    };

    const handleChooseTier = () => {
        setShowTierModal(false);
        openReservationSettings();
    };

    const openReservationSettings = () => {
        setShowReservationSettingsModal(true);
    };

    const closeReservationSettings = () => {
        setShowReservationSettingsModal(false);
    };

    return (
        <View style={styles.container}>
            <View style={styles.headerContainer}>
                <TouchableOpacity
                    style={styles.menuButton}
                    onPress={() => navigation.goBack()}
                >
                    <LeftArrowIcon />
                </TouchableOpacity>
            </View>
            <MapScreen />
            {showTierModal && (
                <TierSelectionModal
                    tiers={tiers}
                    visible={showTierModal}
                    onClose={() => setShowTierModal(false)}
                    selectedTier={selectedTier}
                    onSelectTier={handleSelectTier}
                    onChooseTier={handleChooseTier}
                />
            )}

            <ReservationSettingsModal
                visible={showReservationSettingsModal}
                onClose={closeReservationSettings}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    headerContainer: {
        // flexDirection: 'row',
        // justifyContent: 'flex-start',
        // padding: 0,
        position: 'absolute',
        top: hp(8),
        left: wp(5),
        zIndex: 1000,
        // backgroundColor: 'red',
    },
});

export default ReserveChoosetier;
