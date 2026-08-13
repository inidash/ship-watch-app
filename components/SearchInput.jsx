import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Image, KeyboardAvoidingView, TouchableWithoutFeedback } from "react-native";

import { icons } from "../constants";

const SearchInput = ({
  title,
  value,
  placeholder,
  handleChangeText,
  otherStyles,
  error,
  onFocus,
  handlePress,
  ...props
}) => {

  const [isFocused, setIsFocused] = useState(false)
  return (
      // <KeyboardAvoidingView>
        // {/* <TouchableWithoutFeedback> */}
          <View>
          <View className={`flex-row w-full h-12 px-3 mb-3 mx-6 ${error ? 'border-red-700' : 'border-black-100'} border-2 bg-black-100 rounded-2xl focus:border-secondary items-center space-x-`}>
            <TextInput 
              className='flex-1 text-white mt-0.5 font-psemibold text-base'
              value={value}
              placeholder={placeholder}
              placeholderTextColor='#7b7b8b'
              onChangeText={handleChangeText}
              onFocus={()=>{
                setIsFocused(true)
              }}
              onBlur={()=> setIsFocused(false)}
            />
            <TouchableOpacity
              onPress={handlePress}
            >
              <Image 
              source = {icons.search}
              className = 'h-5 w-5 text-secondary'
              resizeMode="contain"
              />
            </TouchableOpacity>
          </View>
          {error && <Text className='text-red-700 font-pregular text-lg'>{error}</Text>}
        </View>
        // </TouchableWithoutFeedback>
      // </KeyboardAvoidingView>
  );
};

export default SearchInput;
