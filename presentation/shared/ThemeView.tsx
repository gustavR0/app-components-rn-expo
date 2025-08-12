import { useThemeColor } from '@/hooks/useThemeColor';
import { View, ViewProps } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface Props extends ViewProps {
    className?: string;
    margin?: boolean;
    safe?: boolean;
    bgColor?: string;
}

const ThemeView = ({ className, margin = false, safe =false, bgColor, children, style }: Props) => {
    const themeBackgroundColor = useThemeColor({}, 'background');
    const backgroundColor = bgColor ?? themeBackgroundColor;

    const safeArea = useSafeAreaInsets();

  return (
    <View style={[
        {
            backgroundColor,
            flex: 1,
            paddingTop: safe ? safeArea.top : 0,
            marginHorizontal: margin ? 10 : 0,
        },
        style
    ]}
    className={className}
    >
      {children}
    </View>
  )
}

export default ThemeView