import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, StatusBar, Dimensions, Platform } from "react-native";
import Swiper from "react-native-swiper";
import colors from "../../../assets/constants/colors";
import CustomButton from "../../components/CustomButton";
import fonts from "../../../assets/constants/fonts";
import { useNavigation } from "@react-navigation/native";
import screens from "../../../assets/constants/screens";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const Onboarding = () => {
    const navigation = useNavigation();
    const onHandlePress = () => {
        navigation.navigate(screens.SpalshScreen)
    }
    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />
            <Swiper
                loop={false}
                dot={<View style={styles.dot} />}
                activeDot={<View style={styles.activeDot} />}
                paginationStyle={styles.pagination}
            >

                <View style={styles.slide}>
                    <Text style={styles.title}>
                        Your all-<Text style={styles.highlight}>electric</Text>, all eco-friendly taxi service.
                    </Text>
                    <Text style={styles.description}>
                        Our fleet of 100% electric vehicles is ready to get you where you need to go, all while reducing your carbon footprint.
                    </Text>
                </View>

                <View style={styles.slide}>
                    <Text style={styles.title}>
                        Your Ride, <Text style={styles.highlight}>Your Way</Text>
                    </Text>
                    <Text style={styles.description}>
                        Choose from our array of electric taxis to match your comfort, style, and environmental consciousness.
                    </Text>
                </View>


                <View style={styles.slide}>
                    <Text style={styles.title}>
                        24/7 <Text style={styles.highlight}>Availability</Text>
                    </Text>
                    <Text style={styles.description}>
                        Whenever you need a ride, we're here. Get a reliable electric taxi anytime, anywhere.
                    </Text>
                </View>

            </Swiper>

            <View style={styles.buttonContainer}>
                <CustomButton text="Get Started"
                    image={require('../../../assets/images/RightArrow.png')}
                    imageHeight={17.3}
                    imageWidth={8.6}
                    backgroundColor={colors.lightCyan}
                    onPress={onHandlePress} />

            </View>


        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.black,
        paddingHorizontal: wp(5),
    },
    slide: {
        flex: 1,
        justifyContent: "center",
        marginTop: hp(35),
    },
    title: {
        fontSize: 26,
        fontWeight: "bold",
        color: colors.white,
        fontFamily: fonts.InterBold,
        marginBottom: 15,
    },
    highlight: {
        color: colors.lightCyan,
    },
    description: {
        fontSize: 16,
        color: colors.lightGrey,
        flexWrap: 'wrap',
        width: "100%",
        fontFamily: fonts.UrbanistRegular
    },
    pagination: {
        bottom: 60,
    },
    dot: {
        backgroundColor: "#242424",
        width: 25,
        height: 10,
        borderRadius: 4,
        marginHorizontal: 4,
    },
    activeDot: {
        backgroundColor: colors.lightCyan,
        width: 35,
        height: 8,
        borderRadius: 6,
        marginHorizontal: 4,
    },
    paginationContainer: {
        height: 20,
    },
    buttonContainer: {
        marginBottom: Platform.OS === 'ios' ? hp(10) : hp(6),
    },
    arrow: {
        color: "#000",
        fontSize: 18,
        marginLeft: 5,
    },
});

export default Onboarding;
