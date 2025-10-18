import React, { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform, Modal, Switch, TextInput, Image, KeyboardAvoidingView, ScrollView, Keyboard } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import PhoneInput from 'react-native-phone-number-input';
import DateTimePicker from '@react-native-community/datetimepicker';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import InternationalPhoneInput from 'react-native-international-phone-number';
import CountryPicker from 'react-native-country-picker-modal';

import LeftArrowIcon from '../../../assets/images/LeftArrowIcon.svg';
import PersonIcon from '../../../assets/images/PersonIcon.png';
import AddIcon from '../../../assets/images/AddIcon.svg';
import CalendarIcon from '../../../assets/images/CalenderIcon.svg';

import CustomButton from '../../components/CustomButton';
import CustomInput from '../../components/CustomInput';
import KeyboardDismissWrapper from '../../components/KeyboardDismissWrapper';

import colors from '../../../assets/constants/colors';
import fonts from '../../../assets/constants/fonts';
import screens from '../../../assets/constants/screens';
import TitleHeader from '../../components/TitleHeader';

const ProfileSetUp = () => {
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [dateOfBirth, setDateOfBirth] = useState(new Date());
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [phoneNumber, setPhoneNumber] = useState('');
    const [formattedPhoneNumber, setFormattedPhoneNumber] = useState('');
    const [receiveUpdates, setReceiveUpdates] = useState(false);
    const [countryCode, setCountryCode] = useState('US');
    const [countryCallingCode, setCountryCallingCode] = useState('1');
    const [showCountryPicker, setShowCountryPicker] = useState(false);

    const phoneInputRef = useRef(null);
    const navigation = useNavigation();

    const onPressHandle = () => {
        Keyboard.dismiss();
        navigation.navigate(screens.Welcome);
    }

    const handleDateChange = (event, selectedDate) => {
        if (Platform.OS === 'android') {
            setShowDatePicker(false);
        }
        if (selectedDate) {
            setDateOfBirth(selectedDate);
        }
    };

    return (
        <KeyboardDismissWrapper>
            <SafeAreaView style={styles.safeArea}>
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={styles.container}
                    keyboardVerticalOffset={Platform.OS === 'ios' ? 10 : 0}
                    enabled>
                    <ScrollView
                        contentContainerStyle={styles.scrollViewContent}
                        keyboardShouldPersistTaps="handled"
                        showsVerticalScrollIndicator={false}>
                        <TitleHeader title={"Setup your profile"} />

                        <TouchableOpacity style={styles.profileContainer}>
                            <Image source={PersonIcon} style={styles.profileIcon} />
                        </TouchableOpacity>

                        <View style={styles.inputContainer}>
                            <CustomInput label="Full Name" value={fullName} onChangeText={setFullName} placeholder="Ethan Blackwood" />
                            <CustomInput label="Email" value={email} onChangeText={setEmail} placeholder="hello.example@gmail.com" keyboardType="email-address" />

                            <Text style={styles.label}>Date Of Birth</Text>
                            <TouchableOpacity style={styles.datePickerContainer} onPress={() => setShowDatePicker(true)}>
                                <Text style={styles.dateText}>{dateOfBirth.toLocaleDateString()}</Text>
                                <CalendarIcon width={wp(6)} height={wp(6)} />
                            </TouchableOpacity>

                            {showDatePicker && Platform.OS === 'ios' && (
                                <Modal transparent={true} animationType="slide">
                                    <View style={styles.modalContainer}>
                                        <View style={styles.pickerWrapper}>
                                            <DateTimePicker value={dateOfBirth} mode="date" display="spinner" onChange={handleDateChange} />
                                            <TouchableOpacity onPress={() => setShowDatePicker(false)} style={styles.doneButton}>
                                                <Text style={styles.doneText}>Done</Text>
                                            </TouchableOpacity>
                                        </View>
                                    </View>
                                </Modal>
                            )}

                            {showDatePicker && Platform.OS === 'android' && (
                                <DateTimePicker value={dateOfBirth} mode="date" display="calendar" onChange={handleDateChange} />
                            )}

                            <Text style={styles.label}>Phone Number</Text>
                            <View style={styles.customPhoneContainer}>
                                <TouchableOpacity
                                    style={styles.countryPickerButton}
                                    onPress={() => setShowCountryPicker(true)}
                                >
                                    <CountryPicker
                                        countryCode={countryCode}
                                        withFlag
                                        withCallingCode
                                        withFilter
                                        visible={showCountryPicker}
                                        onSelect={(country) => {
                                            setCountryCode(country.cca2);
                                            setCountryCallingCode(country.callingCode[0]);
                                            setShowCountryPicker(false);
                                        }}
                                        onClose={() => setShowCountryPicker(false)}
                                    />
                                    <Text style={styles.callingCodeText}>+{countryCallingCode}</Text>
                                </TouchableOpacity>
                                <TextInput
                                    style={styles.phoneNumberInput}
                                    value={phoneNumber}
                                    onChangeText={setPhoneNumber}
                                    placeholder="Phone number"
                                    keyboardType="phone-pad"
                                />
                            </View>
                        </View>
                        <View style={styles.toggleContainer}>
                            <View style={styles.toggleTextContainer}>
                                <Text style={styles.toggleTitle}>Receive Updates</Text>
                                <Text style={styles.toggleDescription}>
                                    Learn about all our latest updates and activities via email.
                                </Text>
                            </View>
                            <Switch value={receiveUpdates}
                                onValueChange={setReceiveUpdates}
                                thumbColor={receiveUpdates ? colors.white : colors.white}
                                trackColor={{ false: "#D1D5DB", true: colors.darkCyan }}
                                style={styles.switch} />
                        </View>

                        <View style={styles.buttonWrapper}>
                            <CustomButton text="Continue" onPress={onPressHandle} />
                        </View>
                    </ScrollView>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </KeyboardDismissWrapper>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.white,
    },
    container: {
        flex: 1,
    },
    scrollViewContent: {
        flexGrow: 1,
        alignItems: 'center',
        paddingHorizontal: wp(5),
        paddingBottom: Platform.OS === 'ios' ? hp(4) : hp(2),
    },
    titleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        marginTop: Platform.OS === 'ios' ? hp(3) : hp(4),
    },
    backButton: {
        position: 'absolute',
        left: 0,
    },
    backIcon: {
        width: wp(6),
        height: wp(6),
        resizeMode: 'contain',
    },
    header: {
        fontSize: hp(2.5),
        fontFamily: fonts.UrbanistSemiBold,
        color: '#101010',
        textAlign: 'center',
    },
    profileContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: hp(2),
        alignSelf: 'center',
    },
    addIcon: {
        position: 'absolute',
        bottom: 0,
        right: -wp(2),
        backgroundColor: colors.white,
        borderRadius: 50,
        padding: wp(1),
    },
    inputContainer: {
        width: '100%',
    },
    datePickerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: colors.textInputGrey,
        borderRadius: wp(2),
        height: hp(7.3),
        padding: wp(4),
        marginVertical: hp(1.5),
    },
    modalContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        paddingBottom: hp(3),
    },
    pickerWrapper: {
        width: '100%',
        backgroundColor: colors.white,
        borderTopLeftRadius: wp(5),
        borderTopRightRadius: wp(5),
        borderBottomRightRadius: wp(5),
        borderBottomLeftRadius: wp(5),
        paddingVertical: hp(2),
        paddingHorizontal: wp(4),
        alignItems: 'center',
    },
    dateText: {
        fontSize: hp(2.2),
        fontFamily: fonts.UrbanistRegular,
        color: colors.black,
    },
    phoneContainer: {
        width: '100%',
        backgroundColor: colors.textInputGrey,
        borderRadius: 10,
        height: hp(7.3),
        marginVertical: hp(1.5),
        paddingHorizontal: wp(2),
    },
    phoneTextContainer: {
        backgroundColor: 'transparent',
        paddingVertical: 0,
        paddingHorizontal: 0,
        paddingLeft: wp(2),
    },
    flagButton: {
        width: wp(12),
        paddingRight: wp(2),
    },
    countryPickerButton: {
        flexDirection: 'row',
        alignItems: 'center',
        height: '100%',
        paddingHorizontal: wp(3),
    },
    phoneTextInput: {
        height: hp(5),
        color: colors.black,
        fontFamily: fonts.UrbanistRegular,
        fontSize: hp(1.9),
    },
    codeText: {
        color: colors.black,
        fontFamily: fonts.UrbanistRegular,
        fontSize: hp(1.9),
        marginRight: wp(1),
    },
    hiddenCodeText: {
        color: 'transparent', // Make the code text transparent
        width: 0,             // Set width to 0
        height: 0,            // Set height to 0
        padding: 0,           // Remove padding
        margin: 0,            // Remove margin
    },
    toggleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#04CFD933',
        borderRadius: 10,
        // height: hp(8),
        padding: wp(4),
        width: '100%',
        marginTop: hp(0.5),
        flexWrap: 'wrap',
        marginBottom: hp(2),
    },
    toggleTextContainer: {
        width: '80%',
        // flexWrap: 'wrap',
        flexDirection: 'column',
    },
    switch: {
        transform: Platform.OS === 'ios'
            ? [{ scaleX: 0.8 },
            { scaleY: 0.8 }]
            : [{ scaleX: wp(0.25) }, { scaleY: hp(0.13) }],

    },
    toggleTitle: {
        fontSize: hp(1.8),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
    },
    toggleDescription: {
        fontSize: hp(1.6),
        fontFamily: fonts.UrbanistRegular,
        color: colors.black,
        marginTop: hp(0.5),
    },
    label: {
        fontSize: hp(1.8),
        fontFamily: fonts.UrbanistMedium,
        marginBottom: hp(-0.8),
    },
    phoneInput: {
        width: '100%',
        backgroundColor: colors.textInputGrey,
        borderRadius: 10,
        height: hp(7.3),
        paddingHorizontal: wp(4),
        marginVertical: hp(1.5),
    },
    enhancedFlag: {
        width: 32,
        height: 24,
        marginRight: 8,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 3,
    },
    phoneInputContainer: {
        width: '100%',
        height: hp(7.3),
        alignItems: 'center',
        paddingHorizontal: wp(3),
    },
    flagContainer: {
        width: wp(15),
        height: hp(4),
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: wp(2),
    },
    customPhoneContainer: {
        flexDirection: 'row',
        width: '100%',
        backgroundColor: colors.textInputGrey,
        borderRadius: 10,
        height: hp(7.3),
        marginVertical: hp(1.5),
        alignItems: 'center',
    },
    callingCodeText: {
        fontFamily: fonts.UrbanistRegular,
        fontSize: hp(1.9),
        color: colors.black,
        marginLeft: wp(1),
    },
    arrowContainer: {
        marginLeft: wp(1),
    },
    arrowDown: {
        fontSize: hp(1.5),
        color: '#666',
    },
    phoneNumberInput: {
        flex: 1,
        height: '100%',
        fontFamily: fonts.UrbanistRegular,
        fontSize: hp(1.9),
        color: colors.black,
        paddingHorizontal: wp(3),
    },
    buttonWrapper: {
        width: '100%',
        marginTop: hp(2),
        marginBottom: hp(2),
    },
});

export default ProfileSetUp;