import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const CustomCallout = ({name, imo, mmsi, iso, lat,lon, type, ...props}) => {
  return (
    <View className='flex flex-col justify-center items-center bg-primary p-4'>
      <View className=''>
        <Text className='text-white font-pregular mb-2'>Name: {name}</Text>
        <Text className='text-white font-pregular mb-2'>Country iso: {iso}</Text>
      </View>
      <View className=''>
        <Text className='text-white font-pregular mb-2'>IMO: {imo}</Text>
        <Text className='text-white font-pregular mb-2'>MMSI: {mmsi}</Text>
      </View>
      <View className=''>
        <Text className='text-white font-pregular mb-2'>Lat: {lat}</Text>
        <Text className='text-white font-pregular mb-2'>Lon: {lon}</Text>
      </View>
      <View className=''>
        <Text className='text-white font-pregular mb-2'>Type: {type}</Text>
      </View>
    </View>
  )
}

export default CustomCallout

const styles = StyleSheet.create({})