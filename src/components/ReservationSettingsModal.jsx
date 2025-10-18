import React, { useEffect, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Switch,
    Platform,
    Animated
} from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import screens from '../../assets/constants/screens';
// Constants
import colors from '../../assets/constants/colors';
import fonts from '../../assets/constants/fonts';

// Components
import CustomButton from './CustomButton';
import { useNavigation } from '@react-navigation/native';

const ReservationSettingsModal = ({ visible, onClose }) => {
    const navigation = useNavigation()
    const [autoRematch, setAutoRematch] = React.useState(true);
    const slideAnimation = useRef(new Animated.Value(hp(100))).current;

    useEffect(() => {
        if (visible) {
            Animated.timing(slideAnimation, {
                toValue: 0,
                duration: 300,
                useNativeDriver: true,
            }).start();
        } else {
            Animated.timing(slideAnimation, {
                toValue: hp(100),
                duration: 300,
                useNativeDriver: true,
            }).start();
        }
    }, [visible]);

    const toggleAutoRematch = () => {
        setAutoRematch(previousState => !previousState);
    };

    const handleDone = () => {
        navigation.navigate(screens.ReserveChoosetier);
    };

    return (
        <Animated.View
            style={[
                styles.modalContainer,
                { transform: [{ translateY: slideAnimation }] }
            ]}
        >
            <View style={styles.modalContent}>
                <Text style={styles.titleText}>Reservation settings</Text>
                <Text style={styles.subtitleText}>
                    Choose how you're matched with drivers.
                </Text>

                <View style={styles.settingContainer}>
                    <View style={styles.settingHeader}>
                        <Text style={styles.settingTitle}>Auto rematch</Text>
                        <Text style={styles.settingDescription}>
                            Match with a new driver if yours will be late due to slow progress.
                        </Text>

                    </View>
                    <Switch
                        trackColor={{ false: '#E0E0E0', true: colors.darkCyan }}
                        thumbColor={Platform.OS === 'ios' ? '#FFFFFF' : '#FFFFFF'}
                        ios_backgroundColor="#E0E0E0"
                        onValueChange={toggleAutoRematch}
                        value={autoRematch}
                        style={[Platform.OS === 'ios'
                            ? { transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }] }
                            : { width: 40, height: 20 }, { marginLeft: wp(6) }]
                        }
                    />

                </View>

                <View style={styles.buttonContainer}>
                    <CustomButton
                        text="Done"
                        onPress={() => navigation.navigate(screens.HomePage)}
                        backgroundColor={colors.cyan}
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
        backgroundColor: colors.white,
        borderTopLeftRadius: wp(4),
        borderTopRightRadius: wp(4),
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 5,
        zIndex: 1000,
    },
    modalContent: {
        padding: wp(5),
        paddingBottom: Platform.OS === 'ios' ? hp(4) : hp(3),
    },
    titleText: {
        fontSize: hp(2.4),
        fontFamily: fonts.UrbanistBold,
        color: colors.black,
        marginBottom: hp(1),
    },
    subtitleText: {
        fontSize: hp(1.7),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.lightGrey,
        marginBottom: hp(3),
    },
    settingContainer: {
        marginBottom: hp(3),
        flexDirection: 'row',
    },
    settingHeader: {
        // justifyContent: 'space-between',
        // alignItems: 'center',
        marginBottom: hp(1),
        width: '80%',
    },
    settingTitle: {
        fontSize: hp(2),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
    },
    settingDescription: {
        fontSize: hp(1.7),
        fontFamily: fonts.UrbanistRegular,
        color: colors.lightGrey,
    },
    buttonContainer: {
        width: '100%',
        marginTop: hp(0),
        marginBottom: hp(1),
    },
});

export default ReservationSettingsModal; 