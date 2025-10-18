import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import LeftArrowIcon from '../../../../../assets/images/LeftArrowIcon.svg';
import colors from '../../../../../assets/constants/colors';
import fonts from '../../../../../assets/constants/fonts';
import { useNavigation } from '@react-navigation/native';
import BookingList from '../../../../components/BookingList';
import CardIcon from '../../../../../assets/images/CardIcon.svg';
import TitleHeader from '../../../../components/TitleHeader';

const WalletDetails = ({ route }) => {
    const navigation = useNavigation();
    const { walletBalance } = route.params || {};

    const transactions = [
        { id: '1', location: 'Apple University Village', date: '26 Apr, 14:03', price: '$25.00' },
        { id: '2', location: 'Apple University Village', date: '26 Apr, 14:03', price: '$25.00' },
        { id: '3', location: 'Apple University Village', date: '26 Apr, 14:03', price: '$25.00' },
        { id: '4', location: 'Wallet Topup', date: '26 Apr, 14:03', price: '$25.00' },
    ];

    return (
        <SafeAreaView style={styles.container}>

            <TitleHeader title="My wallet"/>


            <Text style={styles.walletAmount}>USD {walletBalance}</Text>


            <Text style={styles.sectionTitle}>Previous transactions</Text>

            <BookingList
                bookings={[{ month: '', data: transactions }]}
                CustomIcon={CardIcon}
                iconHeight={hp(5)}
                iconWidth={wp(10)}
                disabled={true}
            />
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
        marginTop: Platform.OS === 'ios' ? hp(4) : hp(6),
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
    walletAmount: {
        fontSize: hp(3),
        fontFamily: fonts.UrbanistBold,
        color: colors.black,
        marginTop: hp(2),
    },
    sectionTitle: {
        fontSize: hp(2),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
        marginTop: hp(3),
    },
});

export default WalletDetails;
