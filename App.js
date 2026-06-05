import { Button, Column, Host, TextInput } from "@expo/ui";
import { useRef } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function UncontrolledTextInputExample() {
  const inputRef = useRef(null);

  return (
    <View style={styles.container}>
      <Host matchContents={{ vertical: true, horizontal: true }}>
        <Column spacing={8}>
          <TextInput
            ref={inputRef}
            defaultValue="hello"
            placeholder="Type here"
            onChangeText={(value) => console.log(value)}
            underlineColorAndroid="white"
            style={{ backgroundColor: "white" }}
          />
          <Button label="Clear" onPress={() => inputRef.current?.clear()} />
        </Column>
      </Host>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
