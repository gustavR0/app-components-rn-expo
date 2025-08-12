import { Platform, Pressable, Switch, View } from "react-native";
import React from "react";
import ThemeText from "./ThemeText";
import { useThemeColor } from "@/hooks/useThemeColor";

interface Props {
  text?: string;
  value: boolean;
  className?: string;
  onValueChange?: (value: boolean) => void;
}

const isAndroid = Platform.OS === "android";

const ThemedSwitch = ({ text, value, className, onValueChange }: Props) => {

    const switchActiveColor = useThemeColor({}, 'primary')

  return (
    <Pressable
      className={`flex flex-row items-center justify-between active:opacity-80 mx-2 ${className}`}
      onPress={() => onValueChange && onValueChange(!value)}
    >
      {text ? <ThemeText type="h2" >{text}</ThemeText> : <View />}
      <Switch 
        value={value} 
        onValueChange={onValueChange}
        thumbColor={isAndroid ? switchActiveColor : ''}
        trackColor={{
          false: 'gray',
          true: switchActiveColor,
        }}
       />
    </Pressable>
  );
};

export default ThemedSwitch;
