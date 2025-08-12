import { Href, router } from "expo-router";
import { Pressable, View } from "react-native";
import ThemeText from "../shared/ThemeText";
import { useThemeColor } from "@/hooks/useThemeColor";
import { Ionicons } from '@expo/vector-icons';

interface Props {
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  name: string;
  isFirst?: boolean;
  isLast?: boolean;
}

const MenuItem = ({
  title,
  icon,
  name,
  isFirst = false,
  isLast = false,
}: Props) => {

    const routeName = name.split('/')[0] as Href;
    const primaryColor = useThemeColor({}, 'primary')

  return (
    <Pressable 
        onPress={() => router.push(routeName)}
        className="bg-white dark:bg-black/15 px-5 py-2"
        style={{
            ...(isFirst && { borderTopLeftRadius: 10, borderTopRightRadius: 10, paddingTop: 10 }),
            ...(isLast && { borderBottomLeftRadius: 10, borderBottomRightRadius: 10, paddingBottom: 10 }),
        }}
    >
      <View className="flex-row items-center">
        <Ionicons name={icon} size={24} color={primaryColor} className="mr-3" />
        <ThemeText type="h2">{title}</ThemeText>
      </View>
    </Pressable>
  );
};

export default MenuItem;
