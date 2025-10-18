import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    FlatList,
    Modal,
    Image,
    Platform,
    KeyboardAvoidingView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import LeftArrowIcon from '../../../../../assets/images/LeftArrowIcon.svg';
import MasterCardIcon from '../../../../../assets/images/MasterCardIcon.svg';
import VisaIcon from '../../../../../assets/images/VisaIcon.svg';
import AddIconSmall from '../../../../../assets/images/AddIconSmall.svg';
import Card from '../../../../../assets/images/Card.svg';
import PlusIconWhite from '../../../../../assets/images/PlusIconWhite.svg';
import colors from '../../../../../assets/constants/colors';
import RightIcon from '../../../../../assets/images/RightArrow.svg';
import fonts from '../../../../../assets/constants/fonts';
import { useNavigation } from '@react-navigation/native';
import CustomButton from '../../../../components/CustomButton';
import CustomInput from '../../../../components/CustomInput';
import screens from '../../../../../assets/constants/screens';
import TitleHeader from '../../../../components/TitleHeader';
import KeyboardDismissWrapper from '../../../../components/KeyboardDismissWrapper';

const WalletMain = () => {
    const navigation = useNavigation();
    const [isModalVisible, setIsModalVisible] = useState(false);

    const onPressHandle = () => {
        navigation.navigate(screens.WalletAddPaymentMethod);
    };

    const walletBalance = "123.49";

    const paymentMethods = [
        { id: "1", type: "Mastercard", last4: "3894", expiryDate: "08/2025", image: <MasterCardIcon width={wp(6)} height={hp(3)} /> },
        { id: "2", type: "Visa", last4: "2145", expiryDate: "12/2026", image: <VisaIcon width={wp(6)} height={hp(3)} /> }
    ];

    return (
        <SafeAreaView style={styles.container}>

            <TitleHeader title={"Wallet"} />

            <View style={styles.walletCardContainer}>
                <Card width={'100%'} height={Platform.OS === 'android' ? hp(23) : hp(23)} />
                <Text style={styles.walletTitle}>My Wallet</Text>
                <TouchableOpacity onPress={() => navigation.navigate(screens.WalletDetails, { walletBalance })} style={styles.rightIconContainer}>
                    <RightIcon width={wp(6)} height={hp(2.3)} />
                </TouchableOpacity>
                <Text style={styles.walletBalance}>${walletBalance}</Text>
                <TouchableOpacity style={styles.plusIconContainer} onPress={() => navigation.navigate(screens.WalletTopUp)} >
                    <PlusIconWhite width={wp(11)} height={hp(6)} />
                </TouchableOpacity>
            </View>



            <View style={styles.paymentMethodsContainer}>
                <Text style={styles.sectionTitle}>Payment methods</Text>
                <FlatList
                    data={paymentMethods}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={styles.flatListContainer}
                    renderItem={({ item }) => (
                        <TouchableOpacity
                            style={styles.paymentMethodItem}
                            onPress={() => navigation.navigate(screens.WalletPaymentMethod, {
                                cardType: item.type,
                                last4: item.last4,
                                expiryDate: item.expiryDate
                            })}
                        >
                            <View style={styles.paymentRow}>
                                <View style={styles.paymentInfoContainer}>
                                    {item.image}
                                    <Text style={styles.paymentMethodText}>{item.type} ****{item.last4}</Text>
                                </View>
                                <Image source={RightIcon} style={styles.arrowIcon} />
                            </View>
                        </TouchableOpacity>
                    )}
                />
            </View>


            <CustomButton text="Add payment method" backgroundColor='#F1F1F1' onPress={onPressHandle} />


            <Text style={styles.promotionText}>Promotions</Text>
            <TouchableOpacity style={styles.addPromoButton} onPress={() => setIsModalVisible(true)}>
                <AddIconSmall width={wp(4)} height={hp(2)} />
                <Text style={styles.addPromoText}>Add promo code</Text>
            </TouchableOpacity>


            <Modal
                visible={isModalVisible}
                transparent={true}
                animationType="slide"
                onRequestClose={() => setIsModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <KeyboardAvoidingView
                        behavior={Platform.OS === "ios" ? "padding" : "height"}
                        style={styles.modalContainer}
                    >
                        <KeyboardDismissWrapper>
                            <View style={styles.modalContent}>
                                <Text style={styles.modalTitle}>Enter promo code</Text>
                                <CustomInput />
                                <CustomButton text="Add promo code" backgroundColor={colors.darkCyan} />
                                <TouchableOpacity onPress={() => setIsModalVisible(false)}>
                                    <Text style={styles.cancelText}>Cancel</Text>
                                </TouchableOpacity>
                            </View>
                        </KeyboardDismissWrapper>
                    </KeyboardAvoidingView>
                </View>
            </Modal>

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
    walletCardContainer: {
        position: "relative",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: hp(3),
        marginTop: hp(2),
    },

    walletTitle: {
        position: "absolute",
        top: hp(4),
        left: wp(5),
        fontSize: hp(2),
        fontWeight: '600',
        fontFamiy: fonts.UrbanistSemiBold,
        color: colors.black,
    },

    walletBalance: {
        position: "absolute",
        bottom: hp(3.5),
        left: wp(5),
        fontSize: hp(2.6),
        fontFamily: fonts.UrbanistBold,
        color: colors.black,
    },

    plusIconContainer: {
        position: "absolute",
        bottom: hp(2.3),
        right: wp(4),
    },

    rightIconContainer: {
        position: "absolute",
        top: hp(4),
        right: wp(7),
    },

    rightIcon: {
        width: wp(6),
        height: hp(2.5),
        resizeMode: "contain",
    },


    sectionTitle: {
        fontSize: hp(2),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
        marginTop: hp(2),
    },
    paymentMethodItem: {
        paddingVertical: hp(1.5),
        borderBottomWidth: 0.5,
        borderBottomColor: colors.extraLightGrey,
    },
    paymentMethodsContainer: {
        flex: 0,
        marginBottom: hp(1.5),
    },
    modalOverlay: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },

    modalContainer: {
        width: '100%',
        alignItems: 'center',
    },

    modalContent: {
        width: '100%',
        backgroundColor: colors.white,
        padding: hp(3),
        borderTopLeftRadius: wp(4),
        borderTopRightRadius: wp(4),
        alignItems: 'center',
        // height: hp(30),
    },

    modalTitle: {
        fontSize: hp(2.4),
        fontFamily: fonts.UrbanistBold,
        color: colors.black,
        marginBottom: hp(2),
    },

    cancelText: {
        fontSize: hp(2),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
        marginTop: hp(2),
        marginBottom: hp(3),
    },


    flatListContainer: {
        paddingBottom: hp(2),
        flexGrow: 0,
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
    addPromoButton: {
        marginTop: hp(6),
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: hp(4),
    },
    addPromoText: {
        fontSize: hp(2),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
        marginLeft: wp(4),
    },
    promotionText: {
        fontSize: hp(2),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
        marginTop: hp(7),
    },
});

export default WalletMain;
