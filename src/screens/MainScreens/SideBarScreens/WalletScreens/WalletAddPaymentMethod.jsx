import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    TextInput,
    Platform
} from 'react-native';
import CountryPicker from 'react-native-country-picker-modal';
import { SafeAreaView } from 'react-native-safe-area-context';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useNavigation } from '@react-navigation/native';
import LeftArrowIcon from '../../../../../assets/images/LeftArrowIcon.svg';
import CardIconDark from '../../../../../assets/images/CardIconDark.svg';
import AboutIcon from '../../../../../assets/images/AboutIcon.svg';
import colors from '../../../../../assets/constants/colors';
import fonts from '../../../../../assets/constants/fonts';
import CustomButton from '../../../../components/CustomButton';
import screens from '../../../../../assets/constants/screens';
import TitleHeader from '../../../../components/TitleHeader';

const WalletAddPaymentMethod = () => {
    const navigation = useNavigation();

    const [cardNumber, setCardNumber] = useState('');
    const [countryCode, setCountryCode] = useState('US');
    const [countryName, setCountryName] = useState('United States');
    const [countryFlag, setCountryFlag] = useState('🇺🇸');
    const [showCountryPicker, setShowCountryPicker] = useState(false);
    const [expiryDate, setExpiryDate] = useState('');
    const [cvv, setCvv] = useState('');


    const handleCardNumberChange = (text) => {
        let formatted = text.replace(/\D/g, '');
        formatted = formatted.replace(/(\d{4})/g, '$1 ').trim();
        setCardNumber(formatted);
    };

    const onPressHandle = () => {
        navigation.navigate(screens.WalletMain);
    }

    const handleExpiryDateChange = (text) => {
        // Only allow numbers and /
        let newText = text.replace(/[^\d\/]/g, '');

        // Auto add the slash after MM if user types two digits
        if (newText.length === 2 && expiryDate.length === 1) {
            newText += '/';
        }

        // Don't allow more than 5 characters (MM/YY format)
        if (newText.length <= 5) {
            setExpiryDate(newText);
        }
    };

    return (
        <SafeAreaView style={styles.container}>

            <TitleHeader title="Add payment method" />

            <Text style={styles.label}>Card number</Text>
            <View style={styles.inputContainer}>
                <CardIconDark width={wp(6)} height={hp(3)} />
                <TextInput
                    style={styles.cardInput}
                    placeholder="**** **** **** 3894"
                    placeholderTextColor={colors.lightGrey}
                    keyboardType="numeric"
                    maxLength={19}
                    value={cardNumber}
                    onChangeText={handleCardNumberChange}
                />
            </View>

            <View style={styles.row}>
                <View style={styles.inputWrapper}>
                    <Text style={styles.label}>Exp. date</Text>
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.textInput}
                            placeholder="MM/YY"
                            placeholderTextColor={colors.lightGrey}
                            maxLength={5}
                            keyboardType="numeric"
                            value={expiryDate}
                            onChangeText={handleExpiryDateChange}
                        />
                        <AboutIcon width={wp(6)} height={hp(3)} />
                    </View>
                </View>

                <View style={styles.inputWrapper}>
                    <Text style={styles.label}>CVV</Text>
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.textInput}
                            placeholder="123"
                            placeholderTextColor={colors.lightGrey}
                            maxLength={3}
                            keyboardType="numeric"
                            secureTextEntry
                            onChangeText={setCvv}
                        />
                        <AboutIcon width={wp(6)} height={hp(3)} />
                    </View>
                </View>
            </View>

            <Text style={styles.label}>Country</Text>
            <TouchableOpacity
                style={styles.countryContainer}
                onPress={() => setShowCountryPicker(true)}
            >
                <CountryPicker
                    withFlag
                    withFilter
                    withCountryNameButton
                    countryCode={countryCode}
                    onSelect={(country) => {
                        setCountryCode(country.cca2);
                        setCountryName(country.name);
                        setCountryFlag(country.emoji);
                        setShowCountryPicker(false);
                    }}
                    visible={showCountryPicker}
                />
            </TouchableOpacity>


            <View style={styles.saveButton}>
                <CustomButton backgroundColor={"#F1F1F1"} text="Save" height={Platform.OS === 'android' ? hp(8.2) : hp(7.3)} onPress={onPressHandle} />
            </View>

        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white,
        paddingHorizontal: wp(5),
    },
    titleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        marginTop: hp(4),
        marginBottom: hp(2),
    },
    backButton: {
        position: 'absolute',
        left: wp(0),
    },
    screenTitle: {
        fontSize: hp(2.5),
        fontFamily: fonts.UrbanistBold,
        color: colors.black,
        textAlign: 'center',
    },
    label: {
        fontSize: hp(1.8),
        fontFamily: fonts.UrbanistRegular,
        color: colors.black,
        marginTop: hp(2),
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.textInputGrey,
        padding: hp(2),
        borderRadius: wp(2),
        marginTop: hp(1),
        height: Platform.OS === 'android' ? hp(8.2) : hp(7.3),
    },
    cardInput: {
        flex: 1,
        fontSize: Platform.OS === 'android' ? hp(1.7) : hp(1.9),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
        marginLeft: wp(3),
    },
    textInput: {
        flex: 1,
        fontSize: Platform.OS === 'android' ? hp(1.7) : hp(1.9),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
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
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    inputWrapper: {
        width: '48%',
    },
    countryContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.textInputGrey,
        padding: hp(2),
        borderRadius: wp(2),
        marginTop: hp(1),
        height: Platform.OS === 'android' ? hp(8.2) : hp(7.3),
    },
    saveButton: {
        position: 'absolute',
        bottom: hp(6),
        width: '100%',
        alignSelf: 'center',
    },
});

export default WalletAddPaymentMethod;
