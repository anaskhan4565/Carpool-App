import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Image,
    ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useNavigation } from '@react-navigation/native';
import LeftArrowIcon from '../../../../../assets/images/LeftArrowIcon.svg';
import MasterCardIcon from '../../../../../assets/images/MasterCardIcon.svg';
import VisaIcon from '../../../../../assets/images/VisaIcon.svg';
import PaymentIcon from '../../../../../assets/images/PaymentIcon.svg';
import RightIcon from '../../../../../assets/images/RightArrow.png';
import colors from '../../../../../assets/constants/colors';
import fonts from '../../../../../assets/constants/fonts';
import CustomButton from '../../../../components/CustomButton';
import screens from '../../../../../assets/constants/screens';
import TitleHeader from '../../../../components/TitleHeader';

const WalletTopUpPaymentMethod = () => {
    const navigation = useNavigation();
    const [selectedMethod, setSelectedMethod] = useState(null);

    const paymentMethods = [
        { id: "1", type: "Mastercard", last4: "3894", image: <MasterCardIcon width={wp(6)} height={hp(3)} /> },
        { id: "2", type: "Visa", last4: "2145", image: <VisaIcon width={wp(6)} height={hp(3)} /> },
        { id: "3", type: "Cash", image: <PaymentIcon width={wp(6)} height={hp(3)} /> }

    ];

    const handleSelectMethod = (id) => {
        setSelectedMethod(id);
    };

    return (
        <SafeAreaView style={styles.container}>
            <TitleHeader title={"Payment Method"} />

            <Text style={styles.subtitle}>Select a payment method to use</Text>

            <View style={{ paddingBottom: hp(2) }}>
                {paymentMethods.map((item) => (
                    <TouchableOpacity
                        key={item.id}
                        style={[styles.paymentMethodItem, selectedMethod === item.id && styles.selectedMethod]}
                        onPress={() => handleSelectMethod(item.id)}
                    >
                        <View style={styles.paymentRow}>
                            <View style={styles.paymentInfoContainer}>
                                {item.image}
                                <Text style={styles.paymentMethodText}>
                                    {item.type} {item.last4 ? `****${item.last4}` : ''}
                                </Text>
                            </View>
                            <Image source={RightIcon} style={styles.arrowIcon} />
                        </View>
                    </TouchableOpacity>
                ))}
            </View>

            <CustomButton text="Add payment method" backgroundColor={"#F1F1F1"} onPress={() => navigation.navigate(screens.WalletAddPaymentMethod)} />

            <View style={styles.buttonContainer}>
                <CustomButton text="Continue" backgroundColor={colors.cyan} onPress={() => navigation.navigate(screens.WalletTopUpSuccessfull)} />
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
    subtitle: {
        fontSize: hp(1.8),
        fontFamily: fonts.UrbanistRegular,
        color: colors.lightGrey,
        textAlign: 'center',
        marginTop: hp(2),
        marginBottom: hp(2),

    },
    paymentMethodItem: {
        paddingVertical: hp(1.5),
        borderBottomWidth: 0.5,
        borderBottomColor: colors.extraLightGrey,
    },
    paymentRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
    },
    paymentInfoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    paymentMethodText: {
        fontSize: hp(2),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
        marginLeft: wp(3),
    },
    arrowIcon: {
        width: wp(3),
        height: hp(2),
        resizeMode: 'contain',
        marginRight: wp(2),
    },
    buttonContainer: {
        marginTop: hp(4),
        marginBottom: hp(30),
    },
});

export default WalletTopUpPaymentMethod;
