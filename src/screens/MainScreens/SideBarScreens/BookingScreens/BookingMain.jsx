import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    Platform
} from 'react-native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { SafeAreaView } from 'react-native-safe-area-context';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import fonts from '../../../../../assets/constants/fonts';
import CarIcon from '../../../../../assets/images/CarIcon.svg';
import colors from '../../../../../assets/constants/colors';
import { useNavigation } from '@react-navigation/native';
import screens from '../../../../../assets/constants/screens';
import bookingsData from '../../../../../assets/constants/data';
import BookingList from '../../../../components/BookingList';
import TitleHeader from '../../../../components/TitleHeader';

const Tab = createMaterialTopTabNavigator();

const CompletedScreen = () => (
    <View style={styles.sceneContainer}>
        <BookingList
            navigationScreen={screens.BookingDetails}
            bookings={bookingsData}
            CustomIcon={CarIcon}
            iconHeight={hp(3.5)}
            iconWidth={wp(6.5)}
            paddingHorizontal={wp(3)}
        />
    </View>
);

const ScheduledScreen = () => (
    <View style={styles.sceneContainer}>
        <BookingList
            navigationScreen={screens.BookingDetails}
            bookings={bookingsData}
            CustomIcon={CarIcon}
            iconHeight={hp(3.5)}
            iconWidth={wp(6.5)}
            paddingHorizontal={wp(3)}
        />
    </View>
);

const CancelledScreen = () => (
    <View style={styles.sceneContainer}>
        <BookingList
            navigationScreen={screens.BookingDetails}
            bookings={bookingsData}
            CustomIcon={CarIcon}
            showPrice={false}
            iconHeight={hp(3.5)}
            iconWidth={wp(6.5)}
            paddingHorizontal={wp(3)}
        />
    </View>
);

const BookingMain = () => {
    return (
        <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
            <View style={{ paddingHorizontal: wp(5) }}>
                <TitleHeader title={"Bookings"} />
            </View>


            <Tab.Navigator
                initialRouteName="Completed"
                screenOptions={{
                    tabBarActiveTintColor: colors.black,
                    tabBarInactiveTintColor: colors.lightGrey,
                    tabBarLabelStyle: styles.tabLabel,
                    tabBarIndicatorStyle: styles.tabIndicator,
                    tabBarStyle: styles.tabBar,
                    lazy: true,
                }}
            >
                <Tab.Screen name="Completed" component={CompletedScreen} />
                <Tab.Screen name="Scheduled" component={ScheduledScreen} />
                <Tab.Screen name="Cancelled" component={CancelledScreen} />
            </Tab.Navigator>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white,
    },
    sceneContainer: {
        flex: 1,
        backgroundColor: colors.white,
        paddingHorizontal: wp(3),
    },
    tabBar: {
        backgroundColor: colors.white,
        elevation: 0,
        shadowOpacity: 0,
        borderBottomWidth: 1,
        borderBottomColor: colors.extraLightGrey,
        marginTop: hp(1),
    },
    tabLabel: {
        fontSize: hp(2),
        fontFamily: fonts.UrbanistSemiBold,
        textTransform: 'capitalize',
        color: colors.black,
    },
    tabIndicator: {
        backgroundColor: colors.darkCyan,
        height: 2,
    },
});

export default BookingMain;
