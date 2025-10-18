import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Platform,
    Keyboard
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useNavigation } from '@react-navigation/native';
import LeftArrowIcon from '../../../../../assets/images/LeftArrowIcon.svg';
import colors from '../../../../../assets/constants/colors';
import fonts from '../../../../../assets/constants/fonts';
import CustomButton from '../../../../components/CustomButton';
import screens from '../../../../../assets/constants/screens';
import TitleHeader from '../../../../components/TitleHeader';
import KeyboardDismissWrapper from '../../../../components/KeyboardDismissWrapper';

const WalletTopupScreen = () => {
    const navigation = useNavigation();
    const [amount, setAmount] = useState('');

    const onPressHandle = () => {
        navigation.navigate(screens.WalletTopUpPaymentMethod, { topupAmount: amount });
    };

    return (
        <KeyboardDismissWrapper>
            <SafeAreaView style={styles.container}>
                <TitleHeader title={"Topup wallet"} />

                <Text style={styles.subtitle}>Please enter the amount of top-up</Text>

                <View style={styles.inputContainer}>
                    <View style={styles.amountInput}>
                        <Text style={styles.dollarSign}>$</Text>
                        <TextInput
                            style={styles.inputField}
                            placeholderTextColor={colors.lightGrey}
                            keyboardType="numeric"
                            value={amount}
                            onChangeText={(text) => setAmount(text.replace(/[^0-9.]/g, ''))}
                        />
                    </View>
                </View>

                <View style={styles.buttonContainer}>
                    <CustomButton
                        text="Continue"
                        backgroundColor={colors.cyan}
                        onPress={onPressHandle}
                    />
                </View>
            </SafeAreaView>
        </KeyboardDismissWrapper>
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
        left: 0,
    },
    screenTitle: {
        fontSize: hp(2.5),
        fontFamily: fonts.UrbanistBold,
        color: colors.black,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: hp(1.8),
        fontFamily: fonts.UrbanistRegular,
        color: colors.lightGrey,
        textAlign: 'left',
        marginTop: hp(4),
    },
    inputContainer: {
        marginTop: hp(2),
        height: hp(7.3),
    },
    amountInput: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.textInputGrey,
        borderRadius: wp(2),
        paddingHorizontal: wp(4),
        height: hp(7.3),
    },
    dollarSign: {
        fontSize: hp(2),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
        marginRight: wp(2),
    },
    inputField: {
        flex: 1,
        fontSize: hp(2),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
        width: '100%',
        height: hp(7.3),
    },
    buttonContainer: {
        position: 'absolute',
        bottom: Platform.OS === 'android' ? hp(5) : hp(7),
        width: '100%',
        alignSelf: 'center',
    },
});

export default WalletTopupScreen;
