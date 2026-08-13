import { View, Text } from 'react-native'
import React from 'react'
import {useLocalSearchParams} from 'expo-router'

const SearchPicker = () => {
    const {ticker} = useLocalSearchParams()
  return (
    <View>
      <Text>{ticker}</Text>
    </View>
  )
}

export default SearchPicker