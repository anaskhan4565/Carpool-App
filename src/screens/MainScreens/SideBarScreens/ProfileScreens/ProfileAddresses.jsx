import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

import TitleHeader from '../../../../components/TitleHeader';
import Map from '../../../../../assets/images/Map.svg';
import colors from '../../../../../assets/constants/colors';
import fonts from '../../../../../assets/constants/fonts';
import CustomButton from '../../../../components/CustomButton';
import SettingsList from '../../../../components/SettingsList';
import screens from '../../../../../assets/constants/screens';
import ProfileNewAddress from './ProfileNewAddress';
import withKeyboardDismiss from '../../../../components/withKeyboardDismiss';

const ProfileAddresses = () => {
    const navigation = useNavigation();

    const addresses = [
        {
            id: '1',
            label: 'Office',
            address: '3607 Whitman Ave N, Seattle, WA 98103',
        },
        {
            id: '2',
            label: "Mom's House",
            address: '7550 19th Ave NW, Seattle, WA 98111',
        },
        {
            id: '3',
            label: 'Gym',
            address: '4345 S Genesee St, Seattle, WA 98118',
        },
    ];

    return (
        <SafeAreaView style={styles.container}>
            <TitleHeader title="Address" />

            <View style={styles.homeContainer}>
                <Text style={styles.sectionTitle}>Home:</Text>
                <Text style={styles.addressText}>2442 NW 64th St, Seattle, WA 98107</Text>
                <Map width={'100%'} height={hp(14.5)} />
            </View>

            <View style={styles.listContainer}>
                {addresses.map((item) => (
                    <SettingsList
                        key={item.id}
                        icon={null}
                        title={item.label}
                        details={item.address}
                        hasBottomBorder={true}
                        onPress={() => navigation.navigate(screens.ProfileEditAddress, {
                            addressTitle: item.label,
                            addressDetails: item.address
                        })}
                    />
                ))}
            </View>

            <View style={styles.buttonContainer}>
                <CustomButton text="Add new address" onPress={() => { navigation.navigate(screens.ProfileNewAddress) }} />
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
    homeContainer: {
        marginTop: hp(2),
    },
    sectionTitle: {
        fontSize: hp(2),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
        marginBottom: hp(0.5),
    },
    addressText: {
        fontSize: hp(1.8),
        fontFamily: fonts.UrbanistRegular,
        color: colors.lightGrey,
        marginBottom: hp(1.5),
    },
    listContainer: {
        marginTop: hp(2),
    },
    buttonContainer: {
        marginTop: hp(2),
        alignSelf: 'center',
        width: '100%',
    },
});

export default withKeyboardDismiss(ProfileAddresses);
