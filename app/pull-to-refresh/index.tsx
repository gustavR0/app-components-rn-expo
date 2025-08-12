import { useThemeColor } from '@/hooks/useThemeColor';
import ThemeText from '@/presentation/shared/ThemeText';
import ThemeView from '@/presentation/shared/ThemeView';
import { useState } from 'react';
import { RefreshControl } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';

const PullToRefreshScreen = () => {

  const primaryColor = useThemeColor({}, 'primary');
  const backgroundColor = useThemeColor({}, 'background');

  const [isRefreshing, setisRefreshing] = useState(false);

  const onRefresh = async () => {
    setisRefreshing(true);
    // Simulate a network request or some processing
    setTimeout(() => {
      setisRefreshing(false);
    }, 2000); // Adjust the timeout as needed
  }
  
  return (
    <ScrollView
      refreshControl={
        <RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} colors={[primaryColor, 'red', 'orange']} progressBackgroundColor={backgroundColor} />
      }
    >
      <ThemeView margin>
        <ThemeText>PullToRefreshScreen</ThemeText>
      </ThemeView>
    </ScrollView>
  );
};
export default PullToRefreshScreen;
