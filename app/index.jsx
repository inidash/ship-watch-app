import { StatusBar } from "expo-status-bar";
import { Link, Redirect, router } from "expo-router";
import { View, Text, Image, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import {images } from "../constants";
import  CustomButton  from "../components/CustomButton";


const Welcome = () => {

 return (
  <SafeAreaView className="bg-primary h-full">
    <ScrollView contentContainerStyle={{ height: "100%"}}>
      <View className="w-full justify-center items-center h-full px-4">
      <View className='flex flex-row items-center justify-center'>
      {/* <Image 
        source={images.steering}
        className='max-w-[50px] h-[40px] mb-4'
        resizeMode="contain"
        /> */}
      </View>
      <Image 
        source={images.ship}
        className='max-w-[250px] h-[250px] mb-4'
        resizeMode="contain"
        />
        <Text className="text-xl text-center text-secondary-200 font-pbold mb-4">
        Ship Watch
       </Text>
        <CustomButton 
            title="Continue here"
            handlePress={()=> router.push('./(tabs)/home')}
            containerStyle='w-full mt-7'
          />
      </View>
    </ScrollView>
    <StatusBar backgroundColor="#161622" style="light"/>
  </SafeAreaView>
 )
};

export default Welcome;
