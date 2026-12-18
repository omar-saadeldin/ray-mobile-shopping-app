import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  // ───────────────────────────────
  // Global containers
  container: {
    flex: 1,
    backgroundColor: "#f6f6f6",
    padding: 16,
  },
  scrollContainer: {
    flexGrow: 1,
    backgroundColor: "#f9f9f9",
    padding: 20,
  },

  // ───────────────────────────────
  // Titles & text
  title: {
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 20,
    marginBottom: 8,
  },
  text: {
    fontSize: 16,
    lineHeight: 24,
    textAlign: "center",
    marginTop: 6,
    opacity: 0.9,
  },

  // ───────────────────────────────
  // Product cards
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 16,
    elevation: 3,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: 180,
    borderRadius: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    padding: 8,
  },
  price: {
    fontSize: 14,
    opacity: 0.7,
    paddingHorizontal: 8,
    marginBottom: 8,
  },
  desc: {
    fontSize: 15,
    lineHeight: 22,
    textAlign: "center",
    marginVertical: 10,
  },

  // ───────────────────────────────
  // Buttons
  btn: {
    backgroundColor: "#111",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 16,
  },
  btnText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },

  // ───────────────────────────────
  // Size selection
  sizeContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  sizeBtn: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 18,
  },
  sizeSelected: {
    backgroundColor: "#000",
    borderColor: "#000",
  },
  sizeText: {
    color: "#000",
    fontWeight: "600",
  },

  // ───────────────────────────────
  // Input fields (for checkout / feedback)
  input: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#ddd",
    fontSize: 14,
  },

  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
   cartItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 10,
    marginBottom: 12,
    padding: 10,
    elevation: 2,
  },
  cartImage: {
    width: 70,
    height: 70,
    borderRadius: 8,
    marginRight: 12,
  },
  remove: {
    color: "red",
    fontWeight: "600",
    paddingHorizontal: 8,
  },
  totalBox: {
    borderTopWidth: 1,
    borderColor: "#ccc",
    paddingVertical: 12,
    marginTop: 8,
  },
  totalText: {
    fontSize: 18,
    fontWeight: "700",
    textAlign: "right",
  },
});
