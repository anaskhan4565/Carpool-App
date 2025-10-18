import React, { useState } from 'react';
import { View, SafeAreaView, StyleSheet } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

import TitleHeader from '../../../../components/TitleHeader';
import SettingsList from '../../../../components/SettingsList';
import NotificationIcon from '../../../../../assets/images/NotificationIcon.svg';
import colors from '../../../../../assets/constants/colors';
import screens from '../../../../../assets/constants/screens';
import { useNavigation } from '@react-navigation/native';
import DiscountModal from '../../../../components/DiscountModal';

const notifications = [
    {
        id: '1',
        title: 'Your ride has arrived',
        details: 'Thomas has arrived in a Tesla Cybertruck - Steel colored with plate no. L-2323-RF',
        navigationScreen: screens.NotificationsRideArrival,
    },
    {
        id: '2',
        title: 'You just got a discount',
        details: 'Special offer today at 25% off just for you',
        navigationScreen: 'DiscountModal',  
    },
    {
        id: '3',
        title: 'Your account top-up was successful',
        details: 'You have successfully topped up with USD 25.00',
        navigationScreen: screens.NotificationsTopUp,
    },
    {
        id: '4',
        title: "We've updated our privacy policy",
        details: 'Our privacy policy has been updated',
        navigationScreen: screens.NotificationsPrivacyPolicy,
    },
];

const NotificationsMain = () => {
    const navigation = useNavigation();
    const [isDiscountModalVisible, setDiscountModalVisible] = useState(false);

    const handleNotificationPress = (item) => {
        if (item.navigationScreen === 'DiscountModal') {
            setDiscountModalVisible(true);
        } else {
            navigation.navigate(item.navigationScreen);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.titleContainer}>
                <TitleHeader title="Notifications" />
            </View>

            <View style={styles.listContainer}>
                {notifications.map((item, index) => (
                    <SettingsList
                        key={item.id}
                        icon={<NotificationIcon width={wp(6)} height={hp(3)} />}
                        title={item.title}
                        details={item.details}
                        hasBottomBorder={index !== notifications.length - 1}
                        onPress={() => handleNotificationPress(item)}
                        showRightArrow={false}
                        textWidth="100%"
                    />
                ))}
            </View>

            <DiscountModal
                visible={isDiscountModalVisible}
                onClose={() => setDiscountModalVisible(false)}
                discountCode="BZH859AIL"
                discountPercent="25%"
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white,
    },
    titleContainer: {
        paddingHorizontal: wp(5),
    },
    listContainer: {
        marginTop: hp(1),
        paddingHorizontal: wp(5),
    },
});

export default NotificationsMain;
