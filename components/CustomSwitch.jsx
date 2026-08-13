import { StyleSheet, Switch, Text, View } from 'react-native'
import React from 'react'


const CustomSwitch = ({
    isEnabled,
    toggleSwitch,
    text,
    icon,
    ...props
    }) => {
  return (
    <View className='flex flex-row justify-between items-center px-4'>
      <View className='flex-1 items-start'>
        <Text className='text-secondary-100 font-pmedium text-1xl'>
            {icon}
            {' '}
            {text}
        </Text>
    </View>
      <View className='items-end'>
        <Switch
            trackColor={{false: '#767577', true: '#81b0ff'}}
            thumbColor={isEnabled ? '#f5dd4b' : '#f4f3f4'}
            ios_backgroundColor="#3e3e3e"
            onValueChange={toggleSwitch}
            value={isEnabled}
        />
      </View>
    </View>
  )
}

export default CustomSwitch

const styles = StyleSheet.create({})