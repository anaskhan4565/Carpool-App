import React, { useEffect, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Platform,
    Animated,
    Image
} from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';


import colors from '../../assets/constants/colors';
import fonts from '../../assets/constants/fonts';

import CustomButton from './CustomButton';

const CancelModal = ({ onYesCancel, onNoCancel }) => {
    const slideAnimation = useRef(new Animated.Value(hp(100))).current;

    useEffect(() => {
        Animated.timing(slideAnimation, {
            toValue: 0,
            duration: 100,
            useNativeDriver: true,
        }).start();
    }, []);

    return (
        <Animated.View
            style={[
                styles.modalContainer,
                { transform: [{ translateY: slideAnimation }] }
            ]}
        >
            <View style={styles.modalContent}>
                <Text style={styles.titleText}>Cancel your trip?</Text>
                <Text style={styles.subtitleText}>
                    You will not be charged a cancellation fee for at this point in time.
                </Text>

                <View style={styles.buttonContainer1}>
                    <CustomButton
                        text="Yes, Cancel"
                        onPress={onYesCancel}
                        backgroundColor={"#F1F1F1"}
                        textColor={colors.black}
                        style={styles.button}
                        borderColor="#E0E0E0"
                    />
                </View>
                <View style={styles.buttonContainer2}>


                    <CustomButton
                        text="No, Continue"
                        onPress={onNoCancel}
                        backgroundColor={colors.darkCyan}
                        textColor={colors.black}
                        style={styles.button}
                    />

                </View>

            </View>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    modalContainer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
        alignItems: 'center',
        zIndex: 1000,
        height: hp(100),
    },
    modalContent: {
        width: '100%',
        backgroundColor: colors.white,
        padding: wp(5),
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 5,
    },

    mapImage: {
        width: '100%',
        height: '100%',
    },
    titleText: {
        fontSize: hp(2.4),
        fontFamily: fonts.UrbanistBold,
        color: colors.black,
        marginBottom: hp(1),
        // textAlign: 'center',
        marginVertical: hp(3),
    },
    subtitleText: {
        fontSize: hp(1.7),
        fontFamily: fonts.UrbanistRegular,
        color: colors.lightGrey,
        // textAlign: 'center',
        marginBottom: hp(3),
    },
    buttonContainer1: {
        width: '100%',
        marginVertical: hp(1),
    },
    buttonContainer2: {
        width: '100%',
        marginVertical: hp(1),
        marginBottom: hp(4),
    },
    button: {
        marginBottom: hp(2),
    }
});

export default CancelModal; 