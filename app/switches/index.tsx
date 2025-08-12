import ThemedCard from "@/presentation/shared/ThemedCard";
import ThemedSwitch from "@/presentation/shared/ThemedSwitch";
import ThemeView from "@/presentation/shared/ThemeView";
import { useState } from "react";

const Switches = () => {
  const [state, setState] = useState({
    isActive: false,
    isHungry: true,
    isHappy: true,
  });

  const { isActive, isHungry, isHappy } = state;

  return (
    <ThemeView margin className="mt-2">
      <ThemedCard>
        <ThemedSwitch 
          text="Active"
          value={isActive}
          onValueChange={() => setState({ ...state, isActive: !isActive })} 
        />
        <ThemedSwitch 
          text="Hambiento"
          value={isHungry}
          onValueChange={() => setState({ ...state, isHungry: !isHungry })} 
        />
        <ThemedSwitch 
          text="Feliz"
          value={isHappy}
          onValueChange={() => setState({ ...state, isHappy: !isHappy })} 
        />
      </ThemedCard>
    </ThemeView>
  );
};
export default Switches;
