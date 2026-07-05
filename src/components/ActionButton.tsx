import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { Colors } from "../constants/colors";

type Props = {
  title: string;
  onPress: () => void;
};

export default function ActionButton({ title, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.primary,
    padding: 15,
    borderRadius: 12,
    marginVertical: 10,
    width: "100%",
    alignItems: "center",
  },
  text: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: "600",
  },
});