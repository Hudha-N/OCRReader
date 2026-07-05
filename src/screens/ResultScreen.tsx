import { useEffect, useState } from "react";
import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from "react-native";
import { useRoute } from "@react-navigation/native";
import TextRecognition from "@react-native-ml-kit/text-recognition";

export default function ResultScreen() {
  const route = useRoute<any>();
  const { imageUri } = route.params;

  const [text, setText] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const extractText = async () => {
      try {
        const result = await TextRecognition.recognize(imageUri);
        setText(result.text);
      } catch (err) {
        console.log(err);
        setText("Failed to recognize text");
      } finally {
        setLoading(false);
      }
    };

    extractText();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Extracted Text</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#4F46E5" />
      ) : (
        <ScrollView>
          <Text style={styles.text}>{text}</Text>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },
  text: {
    fontSize: 16,
    color: "#111",
  },
});