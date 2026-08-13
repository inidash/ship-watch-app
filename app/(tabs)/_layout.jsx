import React from 'react'
import { StyleSheet, Text, View, Image} from 'react-native'
import {Tabs, redirect} from 'expo-router'

import Fontisto from '@expo/vector-icons/Fontisto';
import AntDesign from '@expo/vector-icons/AntDesign';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

import { icons, images } from '../../constants'
import TabBar from '../../components/TabBar'

// export const TabsIcon = ({icon, color, name, focused}) => {
//   return (
//     <View className='items-center justify-center gap-2'>
//       <Image 
//         source={icon}
//         resizeMode='contain'
//         tintColor={color}
//         classname='w-6 h-6 bg-primary'
//       />
//       <Text classname={`${focused ? 'font-semibold' : 'font-pregular' } mb-1`}>{name}</Text>
//     </View>
//   )
// }
export const LogoTitle = ({title, ...props}) =>{
  return (
    <View className='flex justify-around flex-row items-center'>
      <Image
        style={{ width: 70, height: 55 }}
        source={images.logo}
        className='mr-4'
      />
      <View>
      <Text className='text-white font-pbold text-2xl'> {title}</Text>
      {/* <Text className='text-secondary font-pregular'>{subTitle}</Text> */}
      </View>
    </View>
  );
}

const TabsLayout = () => {
  const activeIcon = '#FF9C01'
    const inactiveIcon = '#fff'
  return (
    <Tabs className='bg-primary w-full'
      // tabBar={ props=> <TabBar {...props} />}
      screenOptions={{
        tabBarStyle : {
          backgroundColor: '#161622',
          
        },
        tabBarIcon: {},
        tabBarActiveTintColor: '#FF9C01',
        tabBarInactiveTintColor: '#fff',
        tabBarActiveBackgroundColor: {},
        tabBarLabelStyle: {fontWeight: 'bold'}
      }}
    >
      <Tabs.Screen 
        name="home"
        options={{
          headerTitle: (props) => <LogoTitle title='Home' {...props} />,
          title:'Home',
          headerStyle: {
            backgroundColor: '#161622',
          },
          // headerShown: false,
          tabBarIcon: ({ focused }) => <Fontisto name="ship" size={24} color={focused ? activeIcon : inactiveIcon} />,
        }}
      />
      <Tabs.Screen 
        name="ship-details"
        options={{
          headerTitle: (props) => <LogoTitle title='VESSEL SETUP'  {...props} />,
          title:'Set Vessel',
          headerStyle: {
            backgroundColor: '#161622',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          tabBarIcon: ({focused}) => <MaterialIcons name="rate-review" size={24} color={focused ? activeIcon : inactiveIcon} className='bg-gray-600 px-3 py-1 border-gray-600 rounded-xl'/>,
        }}
      />

      <Tabs.Screen 
        name="search"
        options={{
          headerTitle: (props) => <LogoTitle title='SEARCH'  {...props} />,
          title:'Search',
          headerStyle: {
            backgroundColor: '#161622',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          tabBarIcon: ({ focused}) => <AntDesign name="search1" size={24} color={focused ? activeIcon : inactiveIcon} />,
        }}
      />
      <Tabs.Screen 
        name="trip-details"
        options={{
          headerTitle: (props) => <LogoTitle title='VOYAGE'  {...props} />,
          title:'Voyage',
          headerStyle: {
            backgroundColor: '#161622',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          tabBarLabelStyle: {

          },
          
          tabBarIcon: ({ focused}) => <Fontisto name="compass-alt" size={24} color={focused ? activeIcon : inactiveIcon} />,
        }}
      />

      <Tabs.Screen 
        name="settings"
        options={{
          headerTitle: (props) => <LogoTitle title='SETTINGS'  {...props} />,
          title:'Settings',
          headerStyle: {
            backgroundColor: '#161622',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          tabBarIcon: ({ focused}) => <AntDesign name="setting" size={24} color={focused ? activeIcon : inactiveIcon} />
        }}
      />
    </Tabs>
  )
}

export default TabsLayout

const styles = StyleSheet.create({})