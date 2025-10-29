import { StyleSheet } from "react-native";

export const imageCarouselStyle = StyleSheet.create({
  wrapper: {
    height: 250,
  },
  slide: {
    width: "100%",
    height: 250,
    justifyContent: "flex-end",
  },
  overlay: {
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  title: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
