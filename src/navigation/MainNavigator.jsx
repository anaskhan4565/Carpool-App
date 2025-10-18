import React, { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import 'react-native-gesture-handler';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Onboarding from "../screens/LoginScreens/OnBoarding";
import screens from "../../assets/constants/screens";
import SplashScreen from "../screens/LoginScreens/SplashScreen";
import SignIn from "../screens/LoginScreens/SignIn";
import ProfileSetUp from "../screens/LoginScreens/ProfileSetUp";
import ForgotPassword from "../screens/LoginScreens/ForgotPassword";
import ChooseNewPassword from "../screens/LoginScreens/ChooseNewPassword";
import ContactVerification from "../screens/LoginScreens/ContactVerification";
import PasswordResetConfirm from "../screens/LoginScreens/PasswordResetConfirm";
import SignUp from "../screens/LoginScreens/SignUp";
import HomePage from "../screens/MainScreens/HomeScreens/HomePage";
import MapScreen from "../screens/MainScreens/HomeScreens/MapScreen";
import WelcomeScreen from "../screens/LoginScreens/Welcome";
import BookingMain from "../screens/MainScreens/SideBarScreens/BookingScreens/BookingMain";
import BookingDetails from "../screens/MainScreens/SideBarScreens/BookingScreens/BookingDetails";
import BookingReciept from "../screens/MainScreens/SideBarScreens/BookingScreens/BookingReciept";
import BookingHelp from "../screens/MainScreens/SideBarScreens/BookingScreens/BookingHelp";
import WalletMain from "../screens/MainScreens/SideBarScreens/WalletScreens/WalletMain";
import WalletDetails from "../screens/MainScreens/SideBarScreens/WalletScreens/WalletDetails";
import WalletPaymentMethod from "../screens/MainScreens/SideBarScreens/WalletScreens/WalletPaymentMethod";
import WalletEditCard from "../screens/MainScreens/SideBarScreens/WalletScreens/WalletEditCard";
import WalletAddPaymentMethod from "../screens/MainScreens/SideBarScreens/WalletScreens/WalletAddPaymentMethod";
import WalletTopup from "../screens/MainScreens/SideBarScreens/WalletScreens/WalletTopUp";
import WalletTopUpPaymentMethod from "../screens/MainScreens/SideBarScreens/WalletScreens/WalletTopUpPaymentMethod";
import WalletTopUpSuccessfull from "../screens/MainScreens/SideBarScreens/WalletScreens/WalletTopUpSuccessfull";
import ProfileMain from "../screens/MainScreens/SideBarScreens/ProfileScreens/ProfileMain";
import ProfileEdit from "../screens/MainScreens/SideBarScreens/ProfileScreens/ProfileEdit";
import ProfileSettings from "../screens/MainScreens/SideBarScreens/ProfileScreens/ProfileSettings";
import ProfileAddresses from "../screens/MainScreens/SideBarScreens/ProfileScreens/ProfileAddresses";
import ProfileEditAddress from "../screens/MainScreens/SideBarScreens/ProfileScreens/ProfileEditAddress";
import ProfileNewAddress from "../screens/MainScreens/SideBarScreens/ProfileScreens/ProfileNewAddress";
import ProfileNotifications from "../screens/MainScreens/SideBarScreens/ProfileScreens/ProfileNotifications";
import NotificationsMain from "../screens/MainScreens/SideBarScreens/NotificationScreens/NotificationsMain";
import NotificationsRideArrival from "../screens/MainScreens/SideBarScreens/NotificationScreens/NotificationsRideArrival";
import NotificationTopUp from "../screens/MainScreens/SideBarScreens/NotificationScreens/NotificationsTopUp";
import NotificationsPrivacyPolicy from "../screens/MainScreens/SideBarScreens/NotificationScreens/NotificationsPrivacyPolicy";
import ChooseTier from "../screens/MainScreens/HomeScreens/ChooseTier";
import ChatScreen from "../screens/MainScreens/HomeScreens/ChatScreen";
import TripRatingScreen from "../screens/MainScreens/HomeScreens/TripRatingScreen";
import ReasonForCancellation from "../screens/MainScreens/HomeScreens/ReasonForCancellation";
import ReserveScreen from "../screens/MainScreens/HomeScreens/ReserveScreen";
import ReserveChoosetier from "../screens/MainScreens/HomeScreens/ReserveChoosetier";

// Import the HOC for keyboard dismiss functionality
// import withKeyboardDismiss from '../components/withKeyboardDismiss';

const Stack = createStackNavigator();

export default function MainNavigator() {
    // To apply keyboard dismiss to all screens, you can wrap each component with the HOC:
    // const WrappedSignIn = withKeyboardDismiss(SignIn);
    // const WrappedSignUp = withKeyboardDismiss(SignUp);
    // etc.

    // Then use these wrapped components in the Stack.Screen components below
    // <Stack.Screen name={screens.SignIn} component={WrappedSignIn} />

    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <NavigationContainer
                initialState={{
                    index: 0,
                    routes: [{ name: screens.Onboarding }],
                }}
            >
                <Stack.Navigator screenOptions={{ headerShown: false }}>
                    <Stack.Screen name={screens.Onboarding} component={Onboarding} />
                    <Stack.Screen name={screens.SpalshScreen} component={SplashScreen} />
                    <Stack.Screen name={screens.SignIn} component={SignIn} />
                    <Stack.Screen name={screens.ProfileSetUp} component={ProfileSetUp} />
                    <Stack.Screen name={screens.ForgotPassword} component={ForgotPassword} />
                    <Stack.Screen name={screens.ChooseNewPassword} component={ChooseNewPassword} />
                    <Stack.Screen name={screens.ContactVerification} component={ContactVerification} />
                    <Stack.Screen name={screens.PasswordResetConfirm} component={PasswordResetConfirm} />
                    <Stack.Screen name={screens.SignUp} component={SignUp} />
                    <Stack.Screen name={screens.HomePage} component={HomePage} />
                    <Stack.Screen name={screens.MapScreen} component={MapScreen} />
                    <Stack.Screen name={screens.Welcome} component={WelcomeScreen} />
                    <Stack.Screen name={screens.BookingMain} component={BookingMain} />
                    <Stack.Screen name={screens.BookingDetails} component={BookingDetails} />
                    <Stack.Screen name={screens.BookingReciept} component={BookingReciept} />
                    <Stack.Screen name={screens.BookingHelp} component={BookingHelp} />
                    <Stack.Screen name={screens.WalletMain} component={WalletMain} />
                    <Stack.Screen name={screens.WalletDetails} component={WalletDetails} />
                    <Stack.Screen name={screens.WalletPaymentMethod} component={WalletPaymentMethod} />
                    <Stack.Screen name={screens.WalletEditCard} component={WalletEditCard} />
                    <Stack.Screen name={screens.WalletAddPaymentMethod} component={WalletAddPaymentMethod} />
                    <Stack.Screen name={screens.WalletTopUp} component={WalletTopup} />
                    <Stack.Screen name={screens.WalletTopUpPaymentMethod} component={WalletTopUpPaymentMethod} />
                    <Stack.Screen name={screens.WalletTopUpSuccessfull} component={WalletTopUpSuccessfull} />
                    <Stack.Screen name={screens.ProfileMain} component={ProfileMain} />
                    <Stack.Screen name={screens.ProfileEdit} component={ProfileEdit} />
                    <Stack.Screen name={screens.ProfileSettings} component={ProfileSettings} />
                    <Stack.Screen name={screens.ProfileAddresses} component={ProfileAddresses} />
                    <Stack.Screen name={screens.ProfileEditAddress} component={ProfileEditAddress} />
                    <Stack.Screen name={screens.ProfileNewAddress} component={ProfileNewAddress} />
                    <Stack.Screen name={screens.ProfileNotifications} component={ProfileNotifications} />
                    <Stack.Screen name={screens.NotificationsMain} component={NotificationsMain} />
                    <Stack.Screen name={screens.NotificationsRideArrival} component={NotificationsRideArrival} />
                    <Stack.Screen name={screens.NotificationsTopUp} component={NotificationTopUp} />
                    <Stack.Screen name={screens.NotificationsPrivacyPolicy} component={NotificationsPrivacyPolicy} />
                    <Stack.Screen name={screens.ChooseTier} component={ChooseTier} />
                    <Stack.Screen name={screens.ChatScreen} component={ChatScreen} />
                    <Stack.Screen name={screens.TripRating} component={TripRatingScreen} />
                    <Stack.Screen name={screens.ReasonForCancellation} component={ReasonForCancellation} />
                    <Stack.Screen name={screens.ReserveScreen} component={ReserveScreen} />
                    <Stack.Screen name={screens.ReserveChoosetier} component={ReserveChoosetier} />
                </Stack.Navigator>
            </NavigationContainer>
        </GestureHandlerRootView>
    );
}
