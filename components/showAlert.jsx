
import { StyleSheet, Text, View, Alert} from 'react-native'
import React from 'react'

const showAlert = () => {
  return (
    Alert.alert('Response Message', 'wrong Vessel details', [
        {
          text: 'Cancel',
          onPress: () => console.log('Cancel Pressed'),
          style: 'cancel',
        },
        {text: 'OK', onPress: () => console.log('OK Pressed')},
      ])
  )
}

export default showAlert

const styles = StyleSheet.create({})