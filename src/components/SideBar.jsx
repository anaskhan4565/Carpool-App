import React, { useRef, useEffect } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    Animated,
    StyleSheet,
    Dimensions,
    TouchableWithoutFeedback,
    Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';


import colors from '../../assets/constants/colors';
import fonts from '../../assets/constants/fonts';


import WalletIcon from '../../assets/images/WalletIcon.svg';
import NotificationIcon from '../../assets/images/NotificationIcon.svg';
import AboutIcon from '../../assets/images/AboutIcon.svg';
import BookingIcon from '../../assets/images/BookingIcon.svg';
import ProfileIcon from '../../assets/images/ProfileIcon.png';
import { useNavigation } from '@react-navigation/native';
import screens from '../../assets/constants/screens';

const { width } = Dimensions.get('window');

const Sidebar = ({ isOpen, onClose }) => {
    const navigation = useNavigation();
    const slideAnim = useRef(new Animated.Value(isOpen ? 0 : -width * 0.8)).current;


    useEffect(() => {
        Animated.timing(slideAnim, {
            toValue: isOpen ? 0 : -width * 0.8,
            duration: 300,
            useNativeDriver: true,
        }).start();
    }, [isOpen]);

    return (
        <>

            {isOpen && (
                <TouchableWithoutFeedback onPress={onClose}>
                    <View style={styles.overlay} />
                </TouchableWithoutFeedback>
            )}


            <Animated.View style={[styles.sidebar, { transform: [{ translateX: slideAnim }] }]}>
                <SafeAreaView style={styles.safeArea}>
                    <View style={styles.sidebarContent}>

                        <View style={styles.profileContainer}>
                            <TouchableOpacity onPress={() => navigation.navigate(screens.ProfileMain)}>
                                <Image source={ProfileIcon} style={styles.profileIcon} />
                            </TouchableOpacity>
                            <Text style={styles.userName}>Liam Harrison</Text>
                            <View style={styles.ratingContainer}>
                                <Text style={styles.rating}>5.0</Text>
                                <Image style={styles.starIcon} source={require('../../assets/images/StarIcon.png')} />
                            </View>

                        </View>


                        <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate(screens.BookingMain)}>
                            <BookingIcon width={hp(3)} height={hp(3)} />
                            <View style={styles.menuTextContainer}>
                                <Text style={styles.menuText}>Bookings</Text>
                                <Text style={styles.menuDescription}>Manage your booking history</Text>
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate(screens.WalletMain)}>
                            <WalletIcon width={hp(3)} height={hp(3)} />
                            <View style={styles.menuTextContainer}>
                                <Text style={styles.menuText}>Wallet</Text>
                                <Text style={styles.menuDescription}>Add funds to your wallet</Text>
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate(screens.NotificationsMain)}>
                            <NotificationIcon width={hp(3)} height={hp(3)} />
                            <View style={styles.menuTextContainer}>
                                <Text style={styles.menuText}>Notifications</Text>
                                <Text style={styles.menuDescription}>See previous notifications</Text>
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.menuItem} onPress={() => alert('About')}>
                            <AboutIcon width={hp(3)} height={hp(3)} />
                            <View style={[styles.menuTextContainer, { color: colors.extraLightGrey }]}>
                                <Text style={[styles.menuText, { color: colors.lightGrey }]}>About</Text>
                            </View>
                        </TouchableOpacity>
                    </View>
                </SafeAreaView>
            </Animated.View>
        </>
    );
};

const styles = StyleSheet.create({
    sidebar: {
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
        width: '80%',
        backgroundColor: colors.white,
        elevation: 5,
        zIndex: 1000,
    },

    safeArea: {
        flex: 1,
        paddingVertical: hp(3),
        paddingHorizontal: wp(5),
    },

    sidebarContent: {
        flex: 1,
        justifyContent: 'flex-start'
    },

    profileContainer: {
        alignItems: 'center',
        marginBottom: hp(3)
    },

    userName: {
        fontSize: hp(2.1),
        fontFamily: fonts.UrbanistBold,
        color: colors.black,
        marginTop: hp(1)
    },
    starIcon: {
        resizeMode: 'contain',
        width: wp(4),
        height: hp(2),
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: hp(1)
    },

    rating: {
        fontSize: hp(2),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.lightGrey,
        marginRight: wp(1)
    },

    star: {
        fontSize: hp(1.5),
        color: colors.darkCyan
    },

    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: hp(2),
    },

    menuTextContainer: {
        marginLeft: wp(3),
        flex: 1
    },

    menuText: {
        fontSize: hp(1.9),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black
    },

    menuDescription: {
        fontSize: hp(1.6),
        fontFamily: fonts.UrbanistRegular,
        color: colors.lightGrey,
        marginTop: hp(0.5)
    },

    overlay: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
    },
});

export default Sidebar;
