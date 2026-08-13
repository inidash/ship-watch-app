import react, {useState} from "react";
import { ActivityIndicator, Text, TouchableOpacity } from "react-native";

const SmallButton = ({
  title,
  handlePress,
  containerStyles,
  textStyles,
  isLoading,
  activeFilter,
  ...props
}) => {
  // const [activeFilter, setActiveFilter] = useState(false)
  return (
    <TouchableOpacity
      onPress={handlePress}
      activeOpacity={0.7}
      className={` ${activeFilter === true && 'bg-primary border border-secondary-100'} bg-secondary rounded-xl h-[25px] mr-3  flex flex-row justify-center items-center ${containerStyles} ${
        isLoading ? "opacity-50" : ""
      }`}
      disabled={isLoading}
      activeFilter={activeFilter}
    >
      <Text className={`${activeFilter === true && 'text-white'}text-primary font-pregular text-sm px-8 ${textStyles}`}>
        {title}
      </Text>

      {isLoading && (
        <ActivityIndicator
          animating={isLoading}
          color="#fff"
          size="small"
          className="ml-2"
        />
      )}
    </TouchableOpacity>
  );
};

export default SmallButton;
