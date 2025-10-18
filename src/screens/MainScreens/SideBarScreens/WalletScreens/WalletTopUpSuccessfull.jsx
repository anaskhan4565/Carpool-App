import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Image
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useNavigation } from '@react-navigation/native';
import colors from '../../../../../assets/constants/colors';
import fonts from '../../../../../assets/constants/fonts';
import TickIcon from '../../../../../assets/images/TickIcon.svg';
import CustomButton from '../../../../components/CustomButton';
import screens from '../../../../../assets/constants/screens';

const WalletTopUpSuccessfull = ({ route }) => {
    const navigation = useNavigation();
    const { topupAmount = 25 } = route.params || {};

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.contentContainer}>
                <View style={styles.iconContainer}>
                    <TickIcon width={wp(30)} height={hp(11)} />
                </View>
                <Text style={styles.title}>Topup Successful</Text>
                <Text style={styles.description}>
                    You have successfully topped up your account with ${topupAmount}
                </Text>
            </View>
            <View style={styles.buttonContainer}>
                <CustomButton text="Continue" backgroundColor={"#F1F1F1"} onPress={() => navigation.navigate(screens.HomePage)} />
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white,
        paddingHorizontal: wp(5),
        justifyContent: 'space-between',
    },
    contentContainer: {
        alignItems: 'center',
        marginTop: hp(10),
    },
    iconContainer: {
        width: wp(20),
        height: wp(20),
        borderRadius: wp(10),
        backgroundColor: colors.cyan,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: hp(2.5),
        fontFamily: fonts.UrbanistBold,
        color: colors.black,
        marginTop: hp(4),
    },
    description: {
        fontSize: hp(1.8),
        fontFamily: fonts.UrbanistRegular,
        color: colors.lightGrey,
        textAlign: 'center',
        marginTop: hp(3),
    },
    amount: {
        fontFamily: fonts.UrbanistBold,
        color: colors.black,
    },
    buttonContainer: {
        paddingBottom: hp(4),
    },
});

export default WalletTopUpSuccessfull;
