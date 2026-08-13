import { View, Text } from 'react-native'
import RNPickerSelect from 'react-native-picker-select';

import React from 'react'

const SelectDropdown = ({
    
}) => {
  // statusList = [
  //       'under way using engine.',
  //       'at anchor',
  //        'not under command',
  //         'restricted maneuverability.',
  //          'constrained by her draught',
  //          ' moored.',
  //          'aground.',
  //          'engaged in fishing'
  //   ]
    return (
        <View>
          <Text className='text-base text-gray-100 mb-3 font-pbold'></Text>
          <View className='w-full h-14 px-4 mb-3 border-black-200 bg-white border-2 rounded-2xl focus:border-secondary items-center'>
            
          </View>
        </View>
      );
}

export default SelectDropdown