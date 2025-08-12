import { useThemeColor } from '@/hooks/useThemeColor';
import FadeInImage from '@/presentation/images/FadeInImage';
import ThemeView from '@/presentation/shared/ThemeView';
import { useState } from 'react';
import { ActivityIndicator, FlatList, View } from 'react-native';

const InfiniteScrollScreen = () => {

  const [numbers, setNumbers] = useState([0,1,2,3,4,5]);
  const primaryColor = useThemeColor({}, 'primary')

  const loadMoreItems = () => {
    const newItems = Array.from({ length: 10 }, (_, i) => i + numbers.length);

    setTimeout(() => {
      setNumbers([...numbers, ...newItems]);
    }, 3000);
  }

  return (
    <ThemeView>
      <FlatList
        data={numbers}
        renderItem={({ item }) => (<ListItem number={item} />)}
        keyExtractor={(item) => item.toString()}
        onEndReached={loadMoreItems}
        onEndReachedThreshold={0.5}
        ListFooterComponent={() => (
          <View style={{ height:150, justifyContent: 'center' }}>
            <ActivityIndicator size="large" color={primaryColor} />
          </View>
        )}
      />
    </ThemeView>
  );
};
export default InfiniteScrollScreen;

interface ListItemProps {
  number: number;
}

const ListItem = ({ number }: ListItemProps) => {
  return (
    <FadeInImage
      uri={`https://picsum.photos/id/${number}/500/400`}
      style={{ width: '100%', height: 400 }}
    />
  );
}