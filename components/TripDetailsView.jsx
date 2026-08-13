import React from 'react'
import { View, Text, Image } from 'react-native'


const TripDetailsView = ({image, title, description,textStyle}) => {
  return (
    <View className='m-1 shadow-lg'>
        
      <View className='flex flex-row justify-between items-center text-secondary-200 mb-4 p-4 border-b-gray-200'>
        <View>
            <Text className={`text-center text-secondary font-pbold text-1xl ${textStyle}`}>{title}</Text>
        </View>
        <View><Text className={`text-center text-secondary font-pbold text-1xl  ${textStyle}`}>{description}</Text></View>
      </View>
    </View>
  )
}

export default TripDetailsView