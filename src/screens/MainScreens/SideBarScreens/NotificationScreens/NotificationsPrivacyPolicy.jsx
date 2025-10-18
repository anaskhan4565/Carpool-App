import React from 'react';
import { View, Text, SafeAreaView, StyleSheet, ScrollView } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

import TitleHeader from '../../../../components/TitleHeader';
import colors from '../../../../../assets/constants/colors';
import fonts from '../../../../../assets/constants/fonts';

const NotificationsPrivacyPolicy = () => {
    return (
        <SafeAreaView style={styles.container} >
            <View style={styles.nestedContainer}>
                <TitleHeader title="Notifications" />
                <View contentContainerStyle={styles.scrollContainer}>
                    <Text style={styles.notificationTitle}>We've updated our privacy policy</Text>

                    <View style={styles.policyContainer}>
                        <Text style={styles.policyTitle}>1. Information Collected:</Text>
                        <Text style={styles.policyText}>
                            We collect information that you provide while creating an account, including your name, email address, phone number, payment information, and your profile picture. We also collect location data and ride information.
                        </Text>

                        <Text style={styles.policyTitle}>2. Data Use:</Text>
                        <Text style={styles.policyText}>
                            Your personal data will be used to provide and improve the services you request, personalize your experience, and communicate with you about services and promotions.
                        </Text>

                        <Text style={styles.policyTitle}>3. Sharing of Information:</Text>
                        <Text style={styles.policyText}>
                            We may share your information with third-party partners for improving the app, offering promotions, or when it's required by law. We will not sell your data to any third-party for their marketing purposes without your consent.
                        </Text>

                        <Text style={styles.policyTitle}>4. Data Security:</Text>
                        <Text style={styles.policyText}>
                            We adopt security measures to protect your personal data from unauthorized access, unlawful processing, accidental loss, destruction, or damage. However, we cannot guarantee complete data security, and users use our app at their own risk.
                        </Text>

                        <Text style={styles.policyTitle}>5. Data Retention:</Text>
                        <Text style={styles.policyText}>
                            Your personal data will be stored for as long as it is necessary for performing our services or as legally required.
                        </Text>
                    </View>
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
    scrollContainer: {
        paddingBottom: hp(5),
    },
    notificationTitle: {
        fontSize: hp(2.3),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
        marginBottom: hp(2),
        marginTop: hp(2),
        marginLeft: wp(2),
    },
    policyContainer: {
        backgroundColor: colors.textInputGrey,
        padding: wp(4),
        borderRadius: wp(3),
    },
    policyTitle: {
        fontSize: hp(1.6),
        fontFamily: fonts.UrbanistBold,
        color: colors.black,
        marginTop: hp(1.5),
        marginBottom: hp(1.5),
    },
    policyText: {
        fontSize: hp(1.6),
        fontFamily: fonts.UrbanistRegular,
        color: colors.black,
        marginTop: hp(0.5),
    },
});

export default NotificationsPrivacyPolicy
