import { View, Text, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import Fontisto from '@expo/vector-icons/Fontisto';
import AntDesign from '@expo/vector-icons/AntDesign';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { icons } from '../constants'
import Search from '../app/(tabs)/search'


const TabBar = ({state, descriptors, navigation}) => {
    const activeIcon = '#fff'
    const inactiveIcon = '#FF9C01'
    const iconns = {
        home: (props) => <Fontisto name="ship" size={24} color={inactiveIcon} {...props} />,
        transmit:(props)=><MaterialIcons name="rate-review" size={24} color="black" {...props}/>,
        search: (props) => <AntDesign name="search1" size={24} color={inactiveIcon} {...props} />,
        Voyage: (props)=><Fontisto name="compass-alt" size={24} color="black" {...props}/>,
        settings: (props) =><AntDesign name="setting" size={24} color={inactiveIcon} {...props} />
    }
  return (
    <View className='bg-primary flex flex-row justify-between h-[50px] w-full items-center'>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
            ? options.title
            : route.name;
        const isFocused = state.index === index;
         
        
        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        const onLongPress = () => {
          navigation.emit({
            type: 'tabLongPress',
            target: route.key,
          });
        };
        
        return (
          <TouchableOpacity
            key={route.name}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarTestID}
            onPress={onPress}
            onLongPress={onLongPress}
            className='items-center pt-2 mx-4 flex-1'
          >
          {/* {
                iconns[route.name]({ color: isFocused ? activeIcon : inactiveIcon })
                
            } */}
            <Text className='text-secondary-200 text-center'>
              {label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  )
}

export default TabBar