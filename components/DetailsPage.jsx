import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'

const DetailsPage = ({title, subTitle, handleOnPress, containerStyle}) => {
  return (
    <View className='items-start m-4 pr-5'>
        <View className={`border-spacing-1 border-b-secondary border w-full mx-4 mb-2 ${containerStyle}`}>
            <Text className='text-secondary-100 font-psemibold text-1xl'>{title}</Text>
            <TouchableOpacity
            onPress={handleOnPress}
            >
            <Text className='text-secondary-200 mt-4 text-1xl'>{subTitle}</Text>
            </TouchableOpacity>
        </View>
    </View>
  )
}

export default DetailsPage