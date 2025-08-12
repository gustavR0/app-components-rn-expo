import ThemedCard from "@/presentation/shared/ThemedCard";
import ThemedTextInput from "@/presentation/shared/ThemedTextInput";
import ThemeText from "@/presentation/shared/ThemeText";
import ThemeView from "@/presentation/shared/ThemeView";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView } from "react-native";

const TextInputsScreen = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const isIos = Platform.OS === 'ios';

  return (
    <KeyboardAvoidingView behavior={isIos ? "height" : undefined}>
      <ScrollView>
        <ThemeView>
          <ThemedCard>
            <ThemedTextInput
              placeholder="Nombre completo"
              autoCapitalize="words"
              autoCorrect={false}
              onChangeText={(text) => setForm({ ...form, name: text })}
            />
            <ThemedTextInput
              placeholder="Correo electrónico"
              autoCorrect={false}
              keyboardType="email-address"
              onChangeText={(text) => setForm({ ...form, email: text })}
            />
            <ThemedTextInput
              placeholder="Número de teléfono"
              autoCorrect={false}
              keyboardType="phone-pad"
              onChangeText={(text) => setForm({ ...form, phone: text })}
            />
          </ThemedCard>

          <ThemedCard className="my-4">
            <ThemeText>{JSON.stringify(form, null, 2)}</ThemeText>
          </ThemedCard>
          <ThemedCard className="my-4">
            <ThemeText>{JSON.stringify(form, null, 2)}</ThemeText>
          </ThemedCard>
          <ThemedCard className="my-4">
            <ThemeText>{JSON.stringify(form, null, 2)}</ThemeText>
          </ThemedCard>
          <ThemedCard className="my-4">
            <ThemeText>{JSON.stringify(form, null, 2)}</ThemeText>
          </ThemedCard>
          <ThemedCard className="my-4">
            <ThemeText>{JSON.stringify(form, null, 2)}</ThemeText>
          </ThemedCard>

          <ThemedCard>
            <ThemedTextInput
              placeholder="Nombre completo"
              autoCapitalize="words"
              autoCorrect={false}
              onChangeText={(text) => setForm({ ...form, name: text })}
            />
          </ThemedCard>
        </ThemeView>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
export default TextInputsScreen;
