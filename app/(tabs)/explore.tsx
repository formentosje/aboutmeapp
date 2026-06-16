import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function ExploreScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Experience & Skills</Text>
        <Text style={styles.headerSub}>A closer look at my background</Text>
      </View>

      {/* Education */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Education</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>BS Information Technology</Text>
          <Text style={styles.cardSub}>Major in Business Analytics</Text>
          <Text style={styles.cardSub}>
            Batangas State University ARASOF-Nasugbu
          </Text>
          <Text style={styles.cardText}>
            Currently studying IT with a focus on business analytics. Learning
            how to use data and technology to help businesses make better
            decisions.
          </Text>
        </View>
      </View>

      {/* Skills Breakdown */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Skills Breakdown</Text>

        <Text style={styles.categoryLabel}>Data & Analytics</Text>
        <View style={styles.chipRow}>
          <View style={styles.chip}>
            <Text style={styles.chipText}>SQL</Text>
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
            <Text style={styles.chipText}>Python</Text>
          </View>
        </View>

        <Text style={styles.categoryLabel}>Web Development</Text>
        <View style={styles.chipRow}>
          <View style={styles.chip}>
            <Text style={styles.chipText}>HTML/CSS</Text>
          </View>
          <View style={styles.chip}>
            <Text style={styles.chipText}>JavaScript</Text>
          </View>
          <View style={styles.chip}>
            <Text style={styles.chipText}>React</Text>
          </View>
        </View>

        <Text style={styles.categoryLabel}>Programming</Text>
        <View style={styles.chipRow}>
          <View style={styles.chip}>
            <Text style={styles.chipText}>Python</Text>
          </View>
          <View style={styles.chip}>
            <Text style={styles.chipText}>Java</Text>
          </View>
        </View>

        <Text style={styles.categoryLabel}>Tools</Text>
        <View style={styles.chipRow}>
          <View style={styles.chip}>
            <Text style={styles.chipText}>Git</Text>
          </View>
          <View style={styles.chip}>
            <Text style={styles.chipText}>VS Code</Text>
          </View>
          <View style={styles.chip}>
            <Text style={styles.chipText}>Figma</Text>
          </View>
        </View>
      </View>

      {/* Goals */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>My Goals</Text>
        <Text style={styles.bodyText}>
          I am looking for internship opportunities in data analytics, business
          intelligence, or mobile and web development. I want to grow my skills
          by working on real projects with a team.
        </Text>
      </View>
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
    padding: 30,
    paddingTop: 60,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 4,
  },
  headerSub: {
    fontSize: 13,
    color: "#c7d2fe",
  },
  section: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#111827",
  },
  card: {
    backgroundColor: "#f9fafb",
    borderRadius: 10,
    padding: 16,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 2,
  },
  cardSub: {
    fontSize: 13,
    color: "#4f46e5",
    fontWeight: "600",
    marginBottom: 2,
  },
  cardText: {
    fontSize: 13,
    color: "#6b7280",
    marginTop: 8,
    lineHeight: 20,
  },
  categoryLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
    marginTop: 12,
    marginBottom: 6,
  },
  chipRow: {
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
  bodyText: {
    fontSize: 14,
    color: "#6b7280",
    lineHeight: 22,
  },
});
