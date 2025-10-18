import React from 'react';
import { View, Text, SafeAreaView, StyleSheet, TouchableOpacity } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useNavigation } from '@react-navigation/native';

import TitleHeader from '../../../../components/TitleHeader';
import colors from '../../../../../assets/constants/colors';
import fonts from '../../../../../assets/constants/fonts';
import screens from '../../../../../assets/constants/screens';
import CustomButton from '../../../../components/CustomButton';

const NotificationTopUp = () => {
    const navigation = useNavigation();

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.nestedContainer}>
                <TitleHeader title="Notifications" />

                <View style={styles.content}>
                    <Text style={styles.notificationTitle}>Your account top-up was successful</Text>
                    <Text style={styles.amountText}>Amount: USD 25.00</Text>

                    <CustomButton text={"Go to transactions"} backgroundColor='#F1F1F1' />
                </View>

            </View>

        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white,
    },
    nestedContainer: {
        flex: 1,
        backgroundColor: colors.white,
        paddingHorizontal: wp(5),
    },
    content: {
        marginTop: hp(3),
    },
    notificationTitle: {
        fontSize: hp(2.3),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
        marginBottom: hp(1),
        marginLeft: wp(2),
    },
    amountText: {
        fontSize: hp(1.8),
        fontFamily: fonts.UrbanistMedium,
        color: colors.lightGrey,
        marginBottom: hp(3),
        marginLeft: wp(2),
    },
    transactionButton: {
        backgroundColor: colors.extraLightGrey,
        paddingVertical: hp(2),
        borderRadius: wp(3),
        alignItems: 'center',
    },
    transactionText: {
        fontSize: hp(2),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
    },
});

export default NotificationTopUp;
