import React, { forwardRef } from 'react';
import {
    View,
    Text,
    SectionList,
    TouchableOpacity,
    StyleSheet
} from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useNavigation } from '@react-navigation/native';

import colors from '../../assets/constants/colors';
import fonts from '../../assets/constants/fonts';

const BookingList = forwardRef(({
    bookings,
    showPrice = true,
    CustomIcon,
    iconWidth,
    iconHeight,
    navigationScreen,
    paddingHorizontal,
    disabled = false,
    hasBottomBorder = false // New Prop to control bottom border
}, ref) => {
    const navigation = useNavigation();

    return (
        <SectionList
            ref={ref}
            sections={bookings}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
                <TouchableOpacity
                    style={[
                        styles.bookingItem,
                        { paddingHorizontal },
                        hasBottomBorder && styles.borderBottom // Apply bottom border if prop is true
                    ]}
                    onPress={() => navigation.navigate(navigationScreen, { ...item })}
                    disabled={disabled}
                >
                    <CustomIcon width={iconWidth} height={iconHeight} />
                    <View style={styles.bookingDetails}>
                        <Text style={styles.location}>{item.location}</Text>
                        <Text style={styles.date}>{item.date}</Text>
                    </View>
                    {showPrice && <Text style={styles.price}>{item.price}</Text>}
                </TouchableOpacity>
            )}
            renderSectionHeader={({ section: { month } }) => (
                <Text style={styles.sectionHeader}>{month}</Text>
            )}
            stickySectionHeadersEnabled={false}
            showsVerticalScrollIndicator={false}
            maintainVisibleContentPosition={{
                minIndexForVisible: 0,
                autoscrollToTopThreshold: 10
            }}
            initialNumToRender={20}
            maxToRenderPerBatch={10}
            windowSize={10}
            removeClippedSubviews={false}
        />
    );
});

// Styles
const styles = StyleSheet.create({
    bookingItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: hp(2),
    },
    borderBottom: {
        borderBottomWidth: 2,
        borderBottomColor: colors.textInputGrey,
    },
    bookingDetails: {
        flex: 1,
        marginLeft: wp(3),
    },
    location: {
        fontSize: hp(1.8),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
    },
    date: {
        fontSize: hp(1.8),
        fontFamily: fonts.UrbanistRegular,
        color: colors.lightGrey,
    },
    price: {
        fontSize: hp(2),
        fontFamily: fonts.UrbanistSemiBold,
        color: colors.black,
    },
    sectionHeader: {
        fontSize: hp(2),
        fontFamily: fonts.UrbanistBold,
        color: colors.black,
        paddingHorizontal: wp(5),
        paddingVertical: hp(1),
        fontWeight: "bold",
    },
});

export default BookingList;
