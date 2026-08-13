import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Image, KeyboardAvoidingView, TouchableWithoutFeedback } from "react-native";

import { icons } from "../constants";

const FormField = ({
  title,
  value,
  placeholder,
  handleChangeText,
  otherStyles,
  onFocus,
  error,
  editable,
  defaultValue,
  keyboardType,
  maxLength,
  
  ...props
}) => {
  // const [showPassword, setShowPassword] = useState(false);
  // const [error, setError] = useState()
  const [focus, setIsfocus] = useState(false)

  return (
    <KeyboardAvoidingView>
      <TouchableWithoutFeedback>
        <View>
          <Text className='text-base text-secondary mb-3 font-pbold'>{title}</Text>
          <View className={`w-full h-12 px-4 mb-3 ${error ? 'border-red-700' : 'border-gray-200'} border-2 rounded-2xl focus:border-secondary items-center`}>
            <TextInput 
              className='flex-1 text-white font-psemibold text-base'
              editable={editable}
              defaultValue={defaultValue}
              keyboardType={keyboardType}
              maxLength={maxLength}
              value={value}
              placeholder={placeholder}
              placeholderTextColor='#7b7b8b'
              onChangeText={handleChangeText}
              onBlur = {() => setIsfocus(false)}
              onFocus={onFocus}
            />
          </View>
          {error &&
            <Text className='text-red-700 font-pregular text-lg'>{error}</Text>
          }
      </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

export default FormField;
