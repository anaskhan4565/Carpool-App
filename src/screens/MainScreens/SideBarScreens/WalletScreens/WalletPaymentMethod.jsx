import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Modal
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import LeftArrowIcon from '../../../../../assets/images/LeftArrowIcon.svg';
import colors from '../../../../../assets/constants/colors';
import fonts from '../../../../../assets/constants/fonts';
import { useNavigation } from '@react-navigation/native';
import CustomButton from '../../../../components/CustomButton';
import CancelIcon from '../../../../../assets/images/CancelIcon.svg';
import screens from '../../../../../assets/constants/screens';
import TitleHeader from '../../../../components/TitleHeader';

const WalletPaymentMethod = ({ route }) => {
    const navigation = useNavigation();
    const [isModalVisible, setIsModalVisible] = useState(false);

    const onPressHandle = () => {

        closeModal();
        navigation.navigate(screens.WalletMain);
    };

    const handleRemove = () => {
        setIsModalVisible(true);
    };

    const closeModal = () => {
        setIsModalVisible(false);
    };

    const confirmDelete = () => {
        setIsModalVisible(false);

    };

    const { cardType = "Mastercard", last4 = "3894", expiryDate = "08/2025" } = route.params || {};

    return (
        <SafeAreaView style={styles.container}>
            <TitleHeader title={"Payment mehtod"} />

            <Text style={styles.cardType}>{cardType}</Text>
            <Text style={styles.cardNumber}>****{last4}</Text>

            <Text style={styles.expiryLabel}>Expiry date</Text>
            <Text style={styles.expiryValue}>{expiryDate}</Text>

            <CustomButton text="Edit payment method" backgroundColor="#F1F1F1" onPress={() => navigation.navigate(screens.WalletEditCard)} />


            <TouchableOpacity style={styles.removeContainer} onPress={handleRemove}>
                <CancelIcon width={wp(6)} height={hp(3)} />
                <Text style={styles.removeText}>Remove</Text>
            </TouchableOpacity>


            <Modal
                animationType="slide"
                transparent={true}
                visible={isModalVisible}
                onRequestClose={closeModal}
            >
                <TouchableOpacity
                    activeOpacity={1}
                    style={styles.modalOverlay}
                    onPress={closeModal}
                >
                    <TouchableOpacity
                        activeOpacity={1}
                        style={styles.modalContainer}
                        onPress={e => e.stopPropagation()}
                    >
                        <Text style={styles.modalTitle}>Remove payment method</Text>
                        <Text style={styles.modalMessage}>
                            Are you sure you want to delete this payment method?
                        </Text>
                        <CustomButton text={'Delete'} backgroundColor='#F1F1F1' textColor='red' onPress={onPressHandle} />

                        <TouchableOpacity onPress={closeModal}>
                            <Text style={styles.cancelText}>No, Cancel</Text>
                        </TouchableOpacity>
                    </TouchableOpacity>
                </TouchableOpacity>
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
    cardType: {
        fontSize: hp(3),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
        marginTop: hp(3),
    },
    cardNumber: {
        fontSize: hp(1.9),
        fontFamily: fonts.UrbanistRegular,
        color: "#8C919E",
        marginTop: hp(1),
    },
    expiryLabel: {
        fontSize: hp(1.9),
        fontFamily: fonts.UrbanistSemiBold,
        color: "#8C919E",
        marginTop: hp(4),
    },
    expiryValue: {
        fontSize: hp(1.9),
        fontFamily: fonts.UrbanistBold,
        color: colors.black,
        marginTop: hp(1),
        marginBottom: hp(4),
    },
    removeContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: hp(4),
    },
    removeText: {
        fontSize: hp(2),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.red,
        marginLeft: wp(2),
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'flex-end',
    },
    modalContainer: {
        backgroundColor: colors.white,
        padding: hp(3),
        borderTopLeftRadius: wp(4),
        borderTopRightRadius: wp(4),
        height: hp(35),
        alignItems: 'center',
    },
    modalTitle: {
        fontSize: hp(2.4),
        fontFamily: fonts.UrbanistBold,
        color: colors.black,
        marginBottom: hp(1),
        alignSelf: 'flex-start',
    },
    modalMessage: {
        fontSize: hp(1.6),
        fontFamily: fonts.UrbanistRegular,
        color: "#8C919E",
        textAlign: 'center',
        marginBottom: hp(3),
        alignSelf: 'flex-start',
    },
    deleteButton: {
        width: '90%',
        backgroundColor: "#F1F1F1",
        paddingVertical: hp(1.8),
        borderRadius: wp(2),
        alignItems: 'center',
    },
    deleteButtonText: {
        fontSize: hp(2),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.red,
    },
    cancelText: {
        fontSize: hp(2),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
        textAlign: 'center',
        marginTop: hp(3),
    },
});

export default WalletPaymentMethod;
