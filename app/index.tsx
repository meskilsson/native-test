import { useState } from "react";
import { Text, View } from "react-native";
import Button from "./components/ui/Button";

export default function Index() {
  const [increment, setIncrement] = useState<number>(0);

  const handleAdd = () => {
    setIncrement((prev) => prev + 1);
  };

  const handleDecrement = () => {
    if (increment === 0) return;
    setIncrement((prev) => prev - 1);
  };

  return (
    <>
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text>Edit app/index.tsx to edit this screen.</Text>
      </View>
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text>Number: {increment}</Text>
        <View>
          <Button onPress={handleAdd}>Increment</Button>
          <Button onPress={handleDecrement}>Decrement</Button>
        </View>
      </View>
    </>
  );
}
