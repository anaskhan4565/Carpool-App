import React, { useState } from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { TouchableOpacity } from 'react-native';

import colors from '../../../../assets/constants/colors';
import MenuIcon from '../../../../assets/images/MenuIcon.svg';
import Sidebar from '../../../components/SideBar';
import RouteSearch from '../../../components/RouteSearch';
import MapScreen from './MapScreen';
const HomePage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => setSidebarOpen(true)}
        >
          <MenuIcon width={wp(15)} height={hp(7)} />
        </TouchableOpacity>
      </View>
      <MapScreen />
      <RouteSearch />

      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    // paddingTop: Platform.OS === 'ios' ? hp(0) : 0,
    // paddingHorizontal: wp(5),
  },
  headerContainer: {
    // flexDirection: 'row',
    // justifyContent: 'flex-start',
    // padding: 0,
    position: 'absolute',
    top: hp(8),
    left: wp(5),
    zIndex: 1000,
    // backgroundColor: 'red',
  },
  menuButton: {
    width: wp(10),
    height: wp(10),
    alignItems: 'center',
    justifyContent: 'center'
  }
});

export default HomePage;
