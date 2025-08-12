import {
  animationMenuRoutes,
  menuRoutes,
  uiMenuRoutes,
} from "@/constants/Routes";
import MenuItem from "@/presentation/menu/MenuItem";
import ThemeView from "@/presentation/shared/ThemeView";
import { View } from "react-native";

const IndexComponent = () => {
  return (
    <ThemeView margin>
      {animationMenuRoutes.map((route, key) => (
        <MenuItem
          key={key}
          title={route.title}
          icon={route.icon}
          name={route.name}
          isFirst={key === 0}
          isLast={key === animationMenuRoutes.length - 1}
        />
      ))}

      <View className="my-2" />

      {uiMenuRoutes.map((route, key) => (
        <MenuItem
          key={key}
          title={route.title}
          icon={route.icon}
          name={route.name}
          isFirst={key === 0}
          isLast={key === uiMenuRoutes.length - 1}
        />
      ))}

      <View className="my-2" />

      {menuRoutes.map((route, key) => (
        <MenuItem
          key={key}
          title={route.title}
          icon={route.icon}
          name={route.name}
          isFirst={key === 0}
          isLast={key === menuRoutes.length - 1}
        />
      ))}
    </ThemeView>
  );
};

export default IndexComponent;
