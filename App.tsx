import 'react-native-gesture-handler';
import React from 'react';
import { createStackNavigator, StackNavigationProp } from '@react-navigation/stack';
import MainNavigator from './src/navigation/MainNavigator';


type RootStackParamList = {
  Home: undefined;
  Details: { message: string };
};

const Stack = createStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <MainNavigator />
  );
}
