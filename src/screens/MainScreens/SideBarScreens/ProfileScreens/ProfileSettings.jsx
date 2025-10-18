import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

import TitleHeader from '../../../../components/TitleHeader';
import SettingsList from '../../../../components/SettingsList';
import withKeyboardDismiss from '../../../../components/withKeyboardDismiss';

import LocationIcon from '../../../../../assets/images/LocationIcon.svg';
import SunIcon from '../../../../../assets/images/SunIcon.svg';
import CircleTickIcon from '../../../../../assets/images/CircleTickIcon.svg';
import PeopleIcon from '../../../../../assets/images/PeopleIcon.svg';
import BellIcon from '../../../../../assets/images/NotificationIcon.svg';
import HelpIcon from '../../../../../assets/images/HelpIcon.svg';
import colors from '../../../../../assets/constants/colors';
import fonts from '../../../../../assets/constants/fonts';
import screens from '../../../../../assets/constants/screens';

const ProfileSettings = () => {
    const navigation = useNavigation();
    const [darkMode, setDarkMode] = useState(false);

    return (
        <SafeAreaView style={styles.container}>
            <TitleHeader title="Settings" />

            <View style={styles.settingsContainer}>
                <SettingsList
                    icon={<LocationIcon width={wp(7)} height={hp(3)} />}
                    title="Address"
                    details="Manage your different addresses"
                    onPress={() => { navigation.navigate(screens.ProfileAddresses) }}
                />
                <SettingsList
                    icon={<BellIcon width={wp(7)} height={hp(3)} />}
                    title="Notification"
                    details="Choose the notifications you would like to receive"
                    onPress={() => { navigation.navigate(screens.ProfileNotifications) }}
                />
                <SettingsList
                    icon={<PeopleIcon width={wp(7)} height={hp(3)} />}
                    title="Manage trusted contacts"
                    details="Share your trip status with friends & family"
                    onPress={() => { }}
                />
                <SettingsList
                    icon={<CircleTickIcon width={wp(7)} height={hp(3)} />}
                    title="Verify your trip"
                    details="Use a PIN to make sure you are in the right car"
                    onPress={() => { }}
                />
                <SettingsList
                    icon={<HelpIcon width={wp(7)} height={hp(3)} />}
                    title="Help"
                    details="Need help with something?"
                    onPress={() => { }}
                />
            </View>

            <View style={styles.darkModeContainer}>
                <View style={styles.darkModeTextContainer}>
                    <SunIcon width={wp(7)} height={hp(3)} />
                    <Text style={styles.darkModeText}>Dark mode</Text>
                </View>
                <Switch
                    value={darkMode}
                    onValueChange={setDarkMode}
                    trackColor={{ false: "#D1D5DB", true: colors.darkCyan }}
                    thumbColor={darkMode ? colors.white : colors.white}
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
    darkModeContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: hp(2),
        borderBottomWidth: 2,
        borderBottomColor: colors.textInputGrey,
        marginLeft: wp(2),


    },
    darkModeTextContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    darkModeText: {
        fontSize: hp(1.8),
        fontFamily: fonts.UrbanistSemiBold,
        fontWeight: '400',
        color: colors.black,
        marginLeft: wp(3),
    },
    switch: {
        transform: [
            { scaleX: 0.8 },
            { scaleY: 0.8 }
        ],
    },
});

export default withKeyboardDismiss(ProfileSettings);
