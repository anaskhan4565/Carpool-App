import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

import TitleHeader from '../../../../components/TitleHeader';
import colors from '../../../../../assets/constants/colors';
import fonts from '../../../../../assets/constants/fonts';
import withKeyboardDismiss from '../../../../components/withKeyboardDismiss';

const ProfileNotifications = () => {
    const [notificationSettings, setNotificationSettings] = useState({
        generalNotification: true,
        inAppNotification: true,
        hapticFeedback: true,
        specialOffers: true,
        promoDiscount: true,
        payments: false,
        appUpdates: false,
    });

    const toggleSwitch = (key) => {
        setNotificationSettings({ ...notificationSettings, [key]: !notificationSettings[key] });
    };

    return (
        <SafeAreaView style={styles.container}>
            <TitleHeader title="Notifications" />

            <View style={styles.settingsContainer}>
                {Object.keys(notificationSettings).map((key, index) => (
                    <View key={index} style={styles.settingRow}>
                        <Text style={styles.settingText}>
                            {key
                                .replace(/([A-Z])/g, ' $1')
                                .replace(/^./, (str) => str.toUpperCase())}
                        </Text>
                        <Switch
                            value={notificationSettings[key]}
                            onValueChange={() => toggleSwitch(key)}
                            trackColor={{ false: "#D1D5DB", true: colors.darkCyan }}
                            thumbColor={notificationSettings[key] ? colors.white : colors.white}
                            style={[
                                styles.switch,
                                Platform.OS === 'android' && {
                                    transform: [{ scaleX: wp(0.3) }, { scaleY: hp(0.15) }],
                                },
                                Platform.OS === 'ios' && {
                                    transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }],
                                },
                            ]}
                        />
                    </View>
                ))}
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
    settingsContainer: {
        marginTop: hp(2),
    },
    settingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: hp(1.8),
        borderBottomWidth: 1,
        borderBottomColor: colors.textInputGrey,
    },
    settingText: {
        fontSize: hp(1.8),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
    },
    switch: {
        marginRight: wp(1),
    },
});

export default withKeyboardDismiss(ProfileNotifications);
