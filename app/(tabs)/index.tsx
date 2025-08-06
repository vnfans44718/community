import { router } from "expo-router";
import { useState } from "react";
import { Pressable, Text } from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const [text, setText] = useState("");

  return (
    <SafeAreaView>
      <Pressable onPress={() => router.push("/explore")}>
        <Text>홈스크린</Text>
      </Pressable>
    </SafeAreaView>
  );
}
