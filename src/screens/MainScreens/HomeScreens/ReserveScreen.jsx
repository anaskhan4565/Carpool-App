import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Platform, Modal, TouchableOpacity, ScrollView, Animated, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

// Import ExpandedRouteSearch component
import ExpandedRouteSearch from '../../../components/ExpandedRouteSearch';

// Icons
import LeftArrowIcon from '../../../../assets/images/LeftArrowIcon.svg';
import CalenderTick from '../../../../assets/images/CalenderTick.svg';
import HourGlass from '../../../../assets/images/HourGlass.svg';
import CardIconDark from '../../../../assets/images/CardIconDark.svg';

// Components
import CustomButton from '../../../components/CustomButton';
import TitleHeader from '../../../components/TitleHeader';

// Constants
import colors from '../../../../assets/constants/colors';
import fonts from '../../../../assets/constants/fonts';
import screens from '../../../../assets/constants/screens';

const height = Dimensions.get('window').height;

const ReserveScreen = () => {
    const navigation = useNavigation();
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [showDatePicker, setShowDatePicker] = useState(Platform.OS === 'ios');
    const [showExpandedSearch, setShowExpandedSearch] = useState(false);
    const animatedValue = useState(new Animated.Value(height))[0];

    useEffect(() => {
        if (showExpandedSearch) {

            Animated.timing(animatedValue, {
                toValue: 0,
                duration: 300,
                useNativeDriver: true,
            }).start();
        }
    }, [showExpandedSearch, animatedValue, height]);

    const handleDateChange = (event, selectedDate) => {
        if (selectedDate) {
            setSelectedDate(selectedDate);
        }
    };

    const handleNext = () => {
        setShowExpandedSearch(true);
        console.log('Showing expanded route search');
    };

    const handleLocationSelect = (location) => {
        console.log('Selected location:', location);
        navigation.navigate(screens.ReserveChoosetier, {
            selectedDate: selectedDate,
        });

    };


    const toggleExpansion = () => {

        Animated.timing(animatedValue, {
            toValue: height,
            duration: 100,
            useNativeDriver: true,
        }).start(() => {
            setShowExpandedSearch(false);
        });
    };

    const formatTime = (date) => {
        let hours = date.getHours();
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12;
        hours = hours ? hours : 12; // the hour '0' should be '12'
        const minutes = date.getMinutes().toString().padStart(2, '0');
        return `${hours}:${minutes} ${ampm}`;
    };

    const formattedDate = selectedDate.toLocaleDateString('en-US', {
        weekday: 'short',
        day: '2-digit',
        month: 'short'
    });

    if (showExpandedSearch) {
        return <ExpandedRouteSearch
            animatedValue={animatedValue}
            toggleExpansion={toggleExpansion}
            handleLocationSelect={handleLocationSelect}
            isVisible={showExpandedSearch}
        />;
    }
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TitleHeader title="Reserve a trip" />
            </View>

            <Text style={styles.dateTimeDisplay}>{formatTime(selectedDate)} · {formattedDate}</Text>

            <View style={styles.datePickerContainer}>
                {Platform.OS === 'ios' && (
                    <View style={styles.iosPickerContainer}>
                        <DateTimePicker
                            value={selectedDate}
                            mode="datetime"
                            display="spinner"
                            onChange={handleDateChange}
                            style={styles.dateTimePicker}
                        />
                    </View>
                )}

                {Platform.OS === 'android' && (
                    <TouchableOpacity
                        style={styles.androidPickerButton}
                        onPress={() => setShowDatePicker(true)}
                    >
                        <Text style={styles.pickerButtonText}>
                            {formatTime(selectedDate)} · {formattedDate}
                        </Text>
                    </TouchableOpacity>
                )}

                {showDatePicker && Platform.OS === 'android' && (
                    <DateTimePicker
                        value={selectedDate}
                        mode="datetime"
                        display="default"
                        onChange={(event, date) => {
                            setShowDatePicker(false);
                            if (date) setSelectedDate(date);
                        }}
                    />
                )}
            </View>

            <View style={styles.featuresContainer}>
                <View style={styles.featureItem}>
                    <CalenderTick width={wp(6)} height={wp(6)} />
                    <Text style={styles.featureText}>
                        Choose your exact pickup time up to 90 days in advance
                    </Text>
                </View>

                <View style={styles.featureItem}>
                    <HourGlass width={wp(6)} height={wp(6)} />
                    <Text style={styles.featureText}>
                        Extra wait time included to help set up your ride
                    </Text>
                </View>

                <View style={styles.featureItem}>
                    <CardIconDark width={wp(6)} height={wp(6)} />
                    <Text style={styles.featureText}>
                        Cancel at no charge up to 60 minutes in advance
                    </Text>
                </View>
            </View>

            <View style={styles.buttonContainer}>
                <CustomButton
                    text="Next"
                    onPress={handleNext}
                    buttonStyle={styles.nextButton}
                />
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white,
    },

    header: {
        paddingHorizontal: wp(5),
    },
    dateTimeDisplay: {
        fontSize: hp(1.8),
        fontFamily: fonts.UrbanistMedium,
        color: colors.black,
        textAlign: 'center',
        marginTop: hp(1),
    },
    datePickerContainer: {
        marginTop: hp(3),
    },
    datePickerTitle: {
        fontSize: hp(2),
        fontFamily: fonts.UrbanistMedium,
        color: '#A0A0A0',
        marginBottom: hp(1),
    },
    iosPickerContainer: {
        alignSelf: "center",
        marginVertical: hp(2),

    },
    dateTimePicker: {
        height: hp(20),
        width: '100%',
    },
    androidPickerButton: {
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: wp(3),
        padding: wp(4),
        marginVertical: hp(2),
        backgroundColor: '#F9F9F9',
    },
    pickerButtonText: {
        fontSize: hp(2.2),
        fontFamily: fonts.UrbanistMedium,
        color: '#000',
        textAlign: 'center',
    },
    featuresTitle: {
        fontSize: hp(2),
        fontFamily: fonts.UrbanistRegular,
        marginTop: hp(4),
        marginBottom: hp(1),
    },
    featuresContainer: {
        borderRadius: wp(3),
        padding: wp(4),
    },
    featureItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: hp(1.5),
        alignSelf: "center",
        marginHorizontal: wp(1),
    },
    featureText: {
        fontSize: hp(1.6),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
        marginLeft: wp(3),
        flex: 1,
    },
    buttonContainer: {
        paddingHorizontal: wp(5),
        paddingBottom: hp(2),
        width: '100%',
        position: 'absolute',
        bottom: hp(4),
    },
});

export default ReserveScreen;
