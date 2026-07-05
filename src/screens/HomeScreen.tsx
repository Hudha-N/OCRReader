import { View, Text, StyleSheet } from "react-native";
import ActionButton from "../components/ActionButton";
import { Colors } from "../constants/colors";
import { useNavigation } from "@react-navigation/native";

export default function HomeScreen() {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📷 OCR Reader</Text>

      <Text style={styles.subtitle}>
        Scan text from images using Google ML Kit
      </Text>

      <View style={styles.buttonContainer}>
        <ActionButton
          title="📷 Scan with Camera"
          onPress={() => navigation.navigate("Camera")}
        />

        <ActionButton
          title="🖼 Pick from Gallery"
          onPress={() => console.log("Gallery")}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 20,
    justifyContent: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: Colors.text,
    textAlign: "center",
  },
  subtitle: {
    textAlign: "center",
    color: Colors.subText,
    marginTop: 10,
    marginBottom: 30,
  },
  buttonContainer: {
    marginTop: 20,
  },
});