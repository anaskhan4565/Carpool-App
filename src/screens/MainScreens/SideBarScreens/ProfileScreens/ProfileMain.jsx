import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Image
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import UserProfileIcon from '../../../../../assets/images/UserProfileIcon.png';
import BriefCaseIcon from '../../../../../assets/images/BriefCaseIcon.svg';
import AddIcon from '../../../../../assets/images/AddIcon.svg';
import SettingsIcon from '../../../../../assets/images/SettingsIcon.svg';
import Map from '../../../../../assets/images/Map.svg';
import LogOutIcon from '../../../../../assets/images/LogOutIcon.svg';
import StarIcon from '../../../../../assets/images/StarIcon.png';
import colors from '../../../../../assets/constants/colors';
import fonts from '../../../../../assets/constants/fonts';
import { useNavigation } from '@react-navigation/native';
import SettingsList from '../../../../components/SettingsList';
import TitleHeader from '../../../../components/TitleHeader';
import screens from '../../../../../assets/constants/screens';
import withKeyboardDismiss from '../../../../components/withKeyboardDismiss';

const ProfileMain = () => {
    const navigation = useNavigation();
    const [user, setUser] = useState({
        name: "Liam Harrison",
        rating: "5.0",
        address: "2442 NW 64th St, Seattle, WA 98107",
        profilePic: require('../../../../../assets/images/UserProfileIcon.png'),
    });

    return (
        <SafeAreaView style={styles.container}>
            <TitleHeader title={"My profile"} />

            <View style={styles.profileContainer}>
                <TouchableOpacity onPress={() => navigation.navigate(screens.ProfileEdit)} style={styles.profilePicContainer}>
                    <Image source={user.profilePic} style={styles.profilePic} />
                </TouchableOpacity>
                <Text style={styles.userName}>{user.name}</Text>
                <View style={styles.ratingContainer}>
                    <Text style={styles.ratingText}>{user.rating}</Text>
                    <Image source={StarIcon} style={styles.StarIcon} />
                </View>
            </View>

            <TouchableOpacity style={styles.sectionContainer} onPress={() => navigation.navigate(screens.ProfileEditAddress, {
                addressTitle: "Home",
                addressDetails: user.address
            })}>
                <Text style={styles.sectionTitle}>Home:</Text>
                <Text style={styles.addressText}>{user.address}</Text>
                <Map width={'100%'} height={hp(14.5)} />
            </TouchableOpacity>

            <View style={styles.sectionContainer}>
                <Text style={styles.sectionTitle}>Saved places</Text>
                <SettingsList
                    icon={<BriefCaseIcon width={wp(5)} height={hp(3)} />}
                    title="Add work address"
                    details=""
                    onPress={() => navigation.navigate(screens.ProfileNewAddress)}
                />
                <SettingsList
                    icon={<AddIcon width={wp(6)} height={hp(3)} />}
                    title="Add a place"
                    details=""
                    hasBottomBorder={false}
                    onPress={() => navigation.navigate(screens.ProfileNewAddress)}
                />
            </View>

            <View style={styles.sectionContainer}>
                <Text style={styles.sectionTitle}>Preferences</Text>
                <SettingsList
                    icon={<SettingsIcon width={wp(5)} height={hp(3)} />}
                    title="Settings"
                    details=""
                    onPress={() => navigation.navigate(screens.ProfileSettings)}
                />
            </View>

            <TouchableOpacity style={styles.logoutContainer} onPress={() => { navigation.navigate(screens.SpalshScreen) }}>
                <LogOutIcon width={wp(5)} height={hp(3)} />
                <Text style={styles.logoutText}>Log out</Text>
            </TouchableOpacity>

        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white,
        paddingHorizontal: wp(5),
    },
    profileContainer: {
        alignItems: 'center',
    },
    profilePicContainer: {
        position: 'relative',
    },
    userName: {
        fontSize: hp(2),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
        marginTop: hp(1),
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: hp(0.5),
    },
    StarIcon: {
        width: wp(3.5),
        height: hp(2),
        resizeMode: 'contain',
    },
    ratingText: {
        fontSize: hp(1.7),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.lightGrey,
        marginRight: wp(1),
    },
    sectionContainer: {
        marginTop: hp(1),
    },
    sectionTitle: {
        fontSize: hp(2),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
        marginBottom: hp(1),
    },
    addressText: {
        fontSize: hp(1.8),
        fontFamily: fonts.UrbanistRegular,
        color: colors.lightGrey,
        marginBottom: hp(1),
    },
    logoutContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: hp(2),
        marginTop: hp(3),
        marginLeft: wp(2),
    },
    logoutText: {
        fontSize: hp(2),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.lightGrey,
        marginLeft: wp(3),
    },
    profilePic: {
        width: wp(20),
        height: hp(10),
        resizeMode: 'contain',
    },
});

export default withKeyboardDismiss(ProfileMain);
