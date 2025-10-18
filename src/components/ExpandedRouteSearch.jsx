import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated, FlatList, Platform, KeyboardAvoidingView } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

import colors from '../../assets/constants/colors';
import fonts from '../../assets/constants/fonts';

import MagnifyingGlassIcon from '../../assets/images/MagnifyingGlass.svg';
import AddIconSmall from '../../assets/images/AddIconSmall.svg';
import CancelIcon from '../../assets/images/Cancel.svg';
import LitBlueIcon from '../../assets/images/LitBlueIcon.svg';
import UnlitBlueIcon from '../../assets/images/UnlitBlueIcon.svg';
import LocationIcon from '../../assets/images/LocationIcon.svg';
import MyLocationIcon from '../../assets/images/MyLocation.svg';

import CustomInput from './CustomInput';
import SettingsList from './SettingsList';

const ExpandedRouteSearch = ({
    animatedValue,
    toggleExpansion,
    handleLocationSelect,
    isVisible
}) => {
    const [startLocationFocused, setStartLocationFocused] = useState(false);
    const [destinationFocused, setDestinationFocused] = useState(false);
    const [startLocationText, setStartLocationText] = useState('');
    const [destinationText, setDestinationText] = useState('');

    const locations = [
        { title: 'Apple University Village', detail: '1600 Pennsylvania Ave NW, Washington, DC 20500' },
        { title: 'Apple University College', detail: '1 Apple Park Way, Cupertino, CA 95014' },
        { title: 'Apple Union Square', detail: '4 Pennsylvania Plaza, New York, NY 10001' },
        { title: 'Apple University Park Village', detail: '450 Serra Mall, Stanford, CA 94305' },
    ];

    const renderLocations = () => {
        const additionalLocation = { title: 'My Location', detail: 'Current location', icon: <MyLocationIcon width={wp(6)} height={wp(6)} /> };
        const allLocations = startLocationFocused ? [additionalLocation, ...locations] : locations;

        return (
            <FlatList
                data={allLocations}
                keyExtractor={(item) => item.title}
                renderItem={({ item }) => (
                    <SettingsList
                        title={item.title}
                        details={item.detail}
                        icon={item.icon || <LocationIcon width={wp(6)} height={wp(6)} />}
                        onPress={() => handleLocationSelect(item)}
                        showRightArrow={false}
                        hasBottomBorder={false}
                    />
                )}
            />
        );
    };

    return (
        <Animated.View style={[styles.expandedView, { transform: [{ translateY: animatedValue }] }]}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 10 : 0}
            >
                <View style={styles.expandedHeader}>
                    <TouchableOpacity onPress={toggleExpansion}>
                        <CancelIcon width={wp(6)} height={wp(6)} />
                    </TouchableOpacity>
                    <Text style={styles.expandedTitle}>Your route</Text>
                    <TouchableOpacity>
                        <AddIconSmall width={wp(4)} height={hp(3)} />
                    </TouchableOpacity>
                </View>

                <CustomInput
                    label=""
                    value={startLocationText}
                    placeholder="Enter pickup location"
                    startIcon={startLocationFocused ? MagnifyingGlassIcon : LitBlueIcon}
                    onChangeText={setStartLocationText}
                    onFocus={() => setStartLocationFocused(true)}
                    onBlur={() => setStartLocationFocused(false)}
                    marginBottom={hp(-2.3)}
                />

                <CustomInput
                    label=""
                    value={destinationText}
                    placeholder="Enter destination"
                    startIcon={destinationFocused ? MagnifyingGlassIcon : UnlitBlueIcon}
                    onChangeText={setDestinationText}
                    onFocus={() => setDestinationFocused(true)}
                    onBlur={() => setDestinationFocused(false)}
                />

                {renderLocations()}
            </KeyboardAvoidingView>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    expandedView: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: hp(100),
        backgroundColor: colors.white,
        paddingTop: Platform.OS === 'ios' ? hp(8) : hp(3),
        paddingHorizontal: wp(5),
        zIndex: 1000,
    },
    expandedHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: wp(2),
        paddingBottom: hp(2),
    },
    expandedTitle: {
        fontSize: hp(2.4),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
    },
    icon: {
        marginRight: wp(2),
    }
});

export default ExpandedRouteSearch; 