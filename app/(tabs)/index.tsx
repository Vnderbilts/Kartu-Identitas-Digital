import { View, Text, StyleSheet, Image } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>

      <View style={styles.card}>

        <View style={styles.imageContainer}>
          <Image
            source={require("../../assets/images/poto.jpeg")}
            style={styles.profileImage}
          />
        </View>

        <Text style={styles.name}>Diki Ferdianto. S</Text>
        <Text style={styles.info}>NIM: 243303621208</Text>
        <Text style={styles.info}>Prodi Sistem Informasi</Text>

        <Text style={styles.quote}>
          "Discipline builds power."
        </Text>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0b0b0d"
  },

  card: {
    width: 320,
    borderRadius: 20,
    padding: 25,
    alignItems: "center",
    backgroundColor: "#151518",

    shadowColor: "#8b0000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 20,

    elevation: 10
  },

  imageContainer: {
    width: 150,
    height: 150,
    borderRadius: 75,
    overflow: "hidden",
    borderWidth: 3,
    borderColor: "#caa45f",
    marginBottom: 15
  },

  profileImage: {
    width: "100%",
    height: "150%",   // membuat gambar turun
    resizeMode: "cover"
  },

  name: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#e0c37a",
    marginBottom: 6
  },

  info: {
    fontSize: 16,
    color: "#d6d6d6",
    marginTop: 2
  },

  quote: {
    marginTop: 18,
    fontSize: 14,
    fontStyle: "italic",
    color: "#8b0000",
    textAlign: "center"
  }

});