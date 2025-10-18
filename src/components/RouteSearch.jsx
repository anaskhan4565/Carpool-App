import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated, Dimensions } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useNavigation } from '@react-navigation/native';

import colors from '../../assets/constants/colors';
import fonts from '../../assets/constants/fonts';
import screens from '../../assets/constants/screens';

import MagnifyingGlassIcon from '../../assets/images/MagnifyingGlass.svg';
import ClockIcon from '../../assets/images/Clock.svg';
import UserAddIcon from '../../assets/images/UserAdd.svg';

import ExpandedRouteSearch from './ExpandedRouteSearch';

const { height } = Dimensions.get('window');

const RouteSearch = () => {
    const navigation = useNavigation();
    const [isExpanded, setIsExpanded] = useState(false);
    const animatedValue = useState(new Animated.Value(height))[0];

    const toggleExpansion = () => {
        Animated.timing(animatedValue, {
            toValue: isExpanded ? height : 0,
            duration: 300,
            useNativeDriver: true,
        }).start(() => setIsExpanded(!isExpanded));
    };

    const handleLocationSelect = (location) => {
        toggleExpansion();
        navigation.navigate(screens.ChooseTier, {
            destination: location.title
        });
    };

    return (
        <>
            <TouchableOpacity style={styles.bottomContainer} onPress={toggleExpansion}>
                <View style={styles.inputBox}>
                    <MagnifyingGlassIcon width={wp(7)} height={wp(7)} style={styles.icon} />
                    <Text style={styles.inputText}>Where to?</Text>
                </View>
                <View style={styles.optionsContainer}>
                    <TouchableOpacity style={styles.optionButton} onPress={toggleExpansion}>
                        <UserAddIcon width={wp(6)} height={wp(6)} style={styles.icon} />
                        <Text style={styles.optionText}>For Someone</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.optionButton} onPress={() => navigation.navigate(screens.ReserveScreen)}>
                        <ClockIcon width={wp(6)} height={wp(6)} style={styles.icon} />
                        <Text style={styles.optionText}>Schedule</Text>
                    </TouchableOpacity>
                </View>
            </TouchableOpacity>

            <ExpandedRouteSearch
                animatedValue={animatedValue}
                toggleExpansion={toggleExpansion}
                handleLocationSelect={handleLocationSelect}
                isVisible={isExpanded}
            />
        </>
    );
};

const styles = StyleSheet.create({
    bottomContainer: {
        position: 'absolute',
        bottom: hp(0),
        width: '100%',
        backgroundColor: colors.white,
        paddingVertical: hp(3),
        alignItems: 'center',
        // marginBottom: hp(2),
        alignSelf: "center",
        paddingHorizontal: wp(5),
    },
    inputBox: {
        width: '100%',
        backgroundColor: colors.textInputGrey,
        padding: hp(2),
        height: hp(7.3),
        borderRadius: wp(3),
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'center',
    },
    inputText: {
        fontSize: hp(2),
        color: colors.black,
        fontFamily: fonts.UrbanistRegular,
        marginLeft: wp(2),
    },
    optionsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        marginTop: hp(2)
    },
    optionButton: {
        flex: 1,
        paddingVertical: hp(2),
        borderRadius: 10,
        alignItems: 'center',
        marginHorizontal: wp(1),
        flexDirection: 'row',
        justifyContent: 'center',
        elevation: 10,
        shadowColor: 'rgba(0, 0, 0, 0.4)',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 6,
        backgroundColor: colors.white,
        marginBottom: hp(2),
    },
    
    optionText: {
        fontSize: hp(2),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
        marginLeft: wp(2),
    },
    icon: {
        marginRight: wp(2),
    }
});

export default RouteSearch; 