import React from 'react';
import {
    View,
    Text,
    Modal,
    TouchableOpacity,
    StyleSheet,
    Clipboard,
    Platform
} from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

import DiscountIcon from '../../assets/images/DiscountIcon.svg';
import CopyIcon from '../../assets/images/CopyIcon.svg';
import colors from '../../assets/constants/colors';
import fonts from '../../assets/constants/fonts';
import CustomButton from './CustomButton';

const DiscountModal = ({ visible, onClose, discountCode = "BZH859AIL", discountPercent = "25%" }) => {
    const handleCopy = () => {
        Clipboard.setString(discountCode);
        alert("Discount code copied!");
    };

    return (
        <Modal
            visible={visible}
            animationType="slide"
            transparent={true}
            onRequestClose={onClose}
        >
            <View style={styles.overlay}>
                <View style={styles.modalContainer}>

                    <Text style={styles.title}>Your discount</Text>


                    <View style={styles.iconContainer}>
                        <DiscountIcon width={wp(20)} height={hp(10)} />
                    </View>


                    <Text style={styles.discountText}>
                        You have a discount of <Text style={styles.boldText}>{discountPercent} off</Text>
                    </Text>


                    <View style={styles.codeContainer}>
                        <Text style={styles.code}>{discountCode}</Text>
                        <TouchableOpacity onPress={handleCopy}>
                            <CopyIcon width={wp(6)} height={hp(3)} />
                        </TouchableOpacity>
                    </View>


                    <View style={styles.divider} />

                    <Text style={styles.termsTitle}>Terms & Conditions</Text>
                    <Text style={styles.termsText}>1. Code is applicable for a limited time period and may expire without prior notification.</Text>
                    <Text style={styles.termsText}>2. This code can be used for the first ride only, and cannot be combined with other promotions or discounts.</Text>
                    <Text style={styles.termsText}>3. The total value of the code is applicable for a single transaction only.</Text>

                    <View style={styles.buttonContainer}>
                        <CustomButton text={"Close"} onPress={onClose} />
                    </View>


                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: 'flex-end',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalContainer: {
        width: '100%',
        backgroundColor: colors.white,
        borderTopLeftRadius: wp(5),
        borderTopRightRadius: wp(5),
        padding: wp(5),
        alignItems: 'center',
        paddingBottom: Platform.OS === 'ios' ? hp(4) : hp(2),
    },
    title: {
        fontSize: hp(2.34),
        fontFamily: fonts.UrbanistBold,
        color: colors.black,
        marginBottom: hp(2),
    },
    iconContainer: {
        marginBottom: hp(2),
    },
    discountText: {
        fontSize: hp(1.85),
        fontFamily: fonts.UrbanistMedium,
        color: colors.lightGrey,
        marginBottom: hp(2),
    },
    boldText: {
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
    },
    codeContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: "#A9EFF2",
        borderRadius: 12,
        paddingHorizontal: wp(4),
        paddingVertical: hp(1.5),
        marginBottom: hp(1),
        height: hp(5),
    },
    code: {
        fontSize: hp(1.7),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
        marginRight: wp(3),
    },
    divider: {
        width: '100%',
        height: 1,
        backgroundColor: colors.textInputGrey,
        marginVertical: hp(2),
    },
    termsTitle: {
        fontSize: hp(2),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
        marginBottom: hp(1),
        alignSelf: 'flex-start',

    },
    termsText: {
        fontSize: hp(1.7),
        fontFamily: fonts.UrbanistMedium,
        color: colors.lightGrey,
        textAlign: 'left',
        width: '100%',
        marginBottom: hp(2),
        marginLeft: wp(3),
    },
    doneButton: {
        backgroundColor: colors.darkCyan,
        width: '100%',
        paddingVertical: hp(2),
        borderRadius: wp(3),
        alignItems: 'center',
        marginTop: hp(2),
    },
    doneText: {
        fontSize: hp(2),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.white,
    },
    buttonContainer: {
        width: "100%",
        marginTop: hp(1),
        marginBottom: hp(2),
    },
});

export default DiscountModal;
