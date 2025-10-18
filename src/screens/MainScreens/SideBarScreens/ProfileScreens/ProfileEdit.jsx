import React, { useState, useRef } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Platform,
    Modal,
    Image,
    TextInput,
    KeyboardAvoidingView,
    ScrollView,
    Alert
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import DateTimePicker from '@react-native-community/datetimepicker';
import PhoneInput from 'react-native-phone-number-input';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import CountryPicker from 'react-native-country-picker-modal';
import { launchImageLibrary } from 'react-native-image-picker';
import UserProfileIcon from '../../../../../assets/images/UserProfileIcon.png';
import AddIcon from '../../../../../assets/images/AddIcon.svg';
import CalendarIcon from '../../../../../assets/images/CalenderIcon.svg';
import CustomButton from '../../../../components/CustomButton';
import CustomInput from '../../../../components/CustomInput';
import colors from '../../../../../assets/constants/colors';
import fonts from '../../../../../assets/constants/fonts';
import TitleHeader from '../../../../components/TitleHeader';
import screens from '../../../../../assets/constants/screens';
import withKeyboardDismiss from '../../../../components/withKeyboardDismiss';

const ProfileEdit = () => {
    const navigation = useNavigation();
    const phoneInputRef = useRef(null);

    const [fullName, setFullName] = useState('Liam Harrison');
    const [email, setEmail] = useState('hello@example.com');
    const [dateOfBirth, setDateOfBirth] = useState(new Date(2000, 0, 22));
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [phoneNumber, setPhoneNumber] = useState('');
    const [formattedPhoneNumber, setFormattedPhoneNumber] = useState('');
    const [countryCode, setCountryCode] = useState('US');
    const [countryCallingCode, setCountryCallingCode] = useState('1');
    const [showCountryPicker, setShowCountryPicker] = useState(false);
    const [profileImage, setProfileImage] = useState(null);

    const handleDateChange = (event, selectedDate) => {
        if (Platform.OS === 'android') setShowDatePicker(false);
        if (selectedDate) setDateOfBirth(selectedDate);
    };

    const openGallery = async () => {
        const options = {
            mediaType: 'photo',
            quality: 0.8,
            includeBase64: false,
        };

        try {
            const result = await launchImageLibrary(options);

            if (result.didCancel) {
                return;
            }

            if (result.errorCode) {
                Alert.alert('Error', result.errorMessage || 'Something went wrong');
                return;
            }

            if (result.assets && result.assets.length > 0) {
                setProfileImage(result.assets[0]);
            }
        } catch (error) {
            Alert.alert('Error', 'Failed to select image');
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <TitleHeader title="Update your profile" />

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1, width: '100%' }}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 10 : 0}
            >
                <ScrollView
                    contentContainerStyle={{ paddingBottom: hp(15) }}
                    showsVerticalScrollIndicator={false}
                >
                    <View style={styles.profileContainer}>
                        <TouchableOpacity style={styles.profilePicWrapper} onPress={openGallery}>
                            {profileImage ? (
                                <Image source={{ uri: profileImage.uri }} style={styles.profilePic} />
                            ) : (
                                <Image source={UserProfileIcon} style={[styles.profilePic2]} />
                            )}
                        </TouchableOpacity>
                    </View>

                    <View style={styles.inputContainer}>
                        <CustomInput label="Full Name" value={fullName} onChangeText={setFullName} />
                        <CustomInput label="Email" value={email} onChangeText={setEmail} placeholder="Enter your email" />

                        <Text style={styles.label}>Date of Birth</Text>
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
                </ScrollView>
            </KeyboardAvoidingView>

            <View style={styles.buttonContainer}>
                <CustomButton text="Update" onPress={() => { }} />
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        backgroundColor: colors.white,
        paddingHorizontal: wp(5),
    },
    profileContainer: {
        alignItems: 'center',
        marginVertical: hp(2),
    },
    profilePicWrapper: {
        position: 'relative',
        alignItems: 'center',
    },
    profilePic: {
        width: wp(20),
        height: wp(20),
        borderRadius: wp(12.5),
    },
    profilePic2: {
        width: wp(20),
        height: wp(20),
        resizeMode: 'contain',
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
    dateText: {
        fontSize: hp(2.2),
        fontFamily: fonts.UrbanistRegular,
        color: colors.black,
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
        borderRadius: wp(5),
        paddingVertical: hp(2),
        paddingHorizontal: wp(4),
        alignItems: 'center',
    },
    doneButton: {
        marginTop: hp(2),
        paddingVertical: hp(1),
        paddingHorizontal: wp(5),
        borderRadius: wp(2),
    },
    doneText: {
        fontSize: hp(2),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
    },
    label: {
        fontSize: hp(1.8),
        fontFamily: fonts.UrbanistMedium,
        marginBottom: hp(-0.8),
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
    countryPickerButton: {
        flexDirection: 'row',
        alignItems: 'center',
        height: '100%',
        paddingHorizontal: wp(3),
    },
    callingCodeText: {
        fontFamily: fonts.UrbanistRegular,
        fontSize: hp(1.9),
        color: colors.black,
        marginLeft: wp(1),
    },
    phoneNumberInput: {
        flex: 1,
        height: '100%',
        fontFamily: fonts.UrbanistRegular,
        fontSize: hp(1.9),
        color: colors.black,
        paddingHorizontal: wp(3),
    },
    buttonContainer: {
        position: 'absolute',
        bottom: Platform.OS === 'android' ? hp(5) : hp(7),
        width: '100%',
    },
});

export default withKeyboardDismiss(ProfileEdit);
