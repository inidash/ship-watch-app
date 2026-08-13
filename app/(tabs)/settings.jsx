import { FlatList, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, {useState}from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Link, router } from 'expo-router'
import DetailsPage from '../../components/DetailsPage'
import CustomSwitch from '../../components/CustomSwitch'

import Entypo from '@expo/vector-icons/Entypo';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import Ionicons from '@expo/vector-icons/Ionicons';

const Settings = () => {
  const [isEnabled, setIsEnabled] = useState(false);
  const toggleSwitch = () => setIsEnabled(previousState => !previousState);
  const [enableAIS, setEnableAIS] = useState(false)
  const toggleAISSwitch = ()=> setEnableAIS(previousState => !previousState)
  const [enableVHF, setEnableVHF] = useState(false)
  const toggleVHFSwitch = ()=> setEnableVHF(previousState => !previousState)
  return (
    <SafeAreaView className=' h-full w-full bg-primary'>
      <ScrollView>
        <View className=''>
          <CustomSwitch 
            icon={<MaterialCommunityIcons name="mapbox" size={17} color="white" />}
            text='Satelite Map View'
            isEnabled={isEnabled}
            toggleSwitch={toggleSwitch}

          />
          <CustomSwitch 
            icon={<Entypo name="signal" size={17} color="yellow" />}
            text=' Internet AIS Service'
            isEnabled={enableAIS}
            toggleSwitch={toggleAISSwitch}
          />
          <CustomSwitch 
            icon={<Ionicons name="radio-outline" size={17} color="white" />}
            text=' VHF AIS Signal'
            isEnabled={enableVHF}
            toggleSwitch={toggleVHFSwitch}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default Settings

const styles = StyleSheet.create({})