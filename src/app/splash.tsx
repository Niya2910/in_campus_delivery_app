import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View
} from "react-native";

export default function SplashScreen() {
  return (
    
      <View style={styles.overlay}>
        
        <View style={styles.logoContainer}>
          <Text style={styles.logo}>🛒</Text>
        </View>

        <Text style={styles.title}>
          CampusKart
        </Text>

        <Text style={styles.subtitle}>
          Everything You Need, Delivered
        </Text>

        <Text style={styles.subtitle}>
          Across Campus
        </Text>

        <ActivityIndicator
          size="large"
          color="#FFFFFF"
          style={{ marginTop: 40 }}
        />

      </View>
    
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(15,76,180,0.75)",
    justifyContent: "center",
    alignItems: "center",
  },

  logoContainer: {
    width: 130,
    height: 130,
    borderRadius: 30,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },

  logo: {
    fontSize: 55,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 40,
    fontWeight: "bold",
    marginTop: 30,
  },

  subtitle: {
    color: "#FFFFFF",
    fontSize: 20,
    marginTop: 5,
  },
});