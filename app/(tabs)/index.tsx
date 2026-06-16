import { useState } from "react";
import {
  Alert,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function HomeScreen() {
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Image
          source={require("C:/Users/JE/Desktop/AboutMeApp/assets/images/1x1.jpg")}
          style={styles.avatar}
        />
        <Text style={styles.name}>Jan Emmanuel Formentos</Text>
        <Text style={styles.tagline}>
          BS Information Technology - Business Analytics
        </Text>
        <Text style={styles.school}>
          Batangas State University ARASOF-Nasugbu
        </Text>
      </View>

      {/* About Me */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About Me</Text>
        <Text style={styles.bodyText}>
          Hi! I'm Jan Emmanuel, an IT student majoring in Business Analytics. I
          am passionate about turning data into decisions and building useful
          applications. I enjoy learning new technologies and applying them to
          real-world problems.
        </Text>
      </View>

      {/* Skills */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Skills</Text>
        <View style={styles.skillsContainer}>
          <View style={styles.chip}>
            <Text style={styles.chipText}>Python</Text>
          </View>
          <View style={styles.chip}>
            <Text style={styles.chipText}>Java</Text>
          </View>
          <View style={styles.chip}>
            <Text style={styles.chipText}>SQL</Text>
          </View>
          <View style={styles.chip}>
            <Text style={styles.chipText}>HTML/CSS</Text>
          </View>
          <View style={styles.chip}>
            <Text style={styles.chipText}>JavaScript</Text>
          </View>
          <View style={styles.chip}>
            <Text style={styles.chipText}>Excel</Text>
          </View>
          <View style={styles.chip}>
            <Text style={styles.chipText}>Tableau</Text>
          </View>
          <View style={styles.chip}>
            <Text style={styles.chipText}>Power BI</Text>
          </View>
          <View style={styles.chip}>
            <Text style={styles.chipText}>React</Text>
          </View>
        </View>
      </View>

      {/* Projects */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Projects</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Sales Dashboard</Text>
          <Text style={styles.cardText}>
            An interactive Tableau dashboard that shows sales trends and KPIs
            using a sample retail dataset.
          </Text>
          <Text style={styles.cardTech}>Tools: Tableau, Excel, SQL</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Student Record System</Text>
          <Text style={styles.cardText}>
            A Java desktop app for managing student enrollment and grades with a
            simple database.
          </Text>
          <Text style={styles.cardTech}>Tools: Java, SQL</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Personal Portfolio Website</Text>
          <Text style={styles.cardText}>
            A simple website I made to show my projects and skills. Hosted on
            GitHub Pages.
          </Text>
          <Text style={styles.cardTech}>Tools: HTML, CSS, JavaScript</Text>
        </View>
      </View>

      {/* Contact Button */}
      <View style={styles.section}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => setModalVisible(true)}
        >
          <Text style={styles.buttonText}>Contact Me</Text>
        </TouchableOpacity>
      </View>

      {/* Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Get in Touch</Text>
            <Text style={styles.modalText}>
              I am currently looking for internship opportunities in data
              analytics or web/mobile development.
            </Text>
            <Pressable
              style={styles.modalButton}
              onPress={() => {
                setModalVisible(false);
                Alert.alert(
                  "Message Sent!",
                  "Thanks for reaching out. I will get back to you soon!",
                );
              }}
            >
              <Text style={styles.modalButtonText}>Send Message</Text>
            </Pressable>
            <Pressable onPress={() => setModalVisible(false)}>
              <Text style={styles.modalClose}>Close</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    backgroundColor: "#4f46e5",
    alignItems: "center",
    padding: 30,
    paddingTop: 60,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 12,
  },
  avatarText: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#4f46e5",
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 4,
  },
  tagline: {
    fontSize: 13,
    color: "#c7d2fe",
    marginBottom: 2,
  },
  school: {
    fontSize: 12,
    color: "#c7d2fe",
    textAlign: "center",
  },
  section: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#111827",
  },
  bodyText: {
    fontSize: 14,
    color: "#6b7280",
    lineHeight: 22,
  },
  skillsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  chip: {
    backgroundColor: "#ede9fe",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  chipText: {
    color: "#4f46e5",
    fontSize: 13,
    fontWeight: "600",
  },
  card: {
    backgroundColor: "#f9fafb",
    borderRadius: 10,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 6,
  },
  cardText: {
    fontSize: 13,
    color: "#6b7280",
    marginBottom: 8,
    lineHeight: 20,
  },
  cardTech: {
    fontSize: 12,
    color: "#4f46e5",
    fontWeight: "600",
  },
  button: {
    backgroundColor: "#4f46e5",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  modalBackground: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 24,
    width: "85%",
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#111827",
  },
  modalText: {
    fontSize: 14,
    color: "#6b7280",
    marginBottom: 20,
    lineHeight: 21,
  },
  modalButton: {
    backgroundColor: "#4f46e5",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 10,
  },
  modalButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 15,
  },
  modalClose: {
    textAlign: "center",
    color: "#6b7280",
    marginTop: 4,
    fontSize: 14,
  },
});
