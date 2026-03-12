import { useState } from "react";
import {
  View, Text, Image, TouchableOpacity,
  ScrollView, StyleSheet, SafeAreaView
} from "react-native";
import { persons } from "../../persons";

export default function HomeScreen() {
  const [selected, setSelected] = useState(persons[0]);
  const [page, setPage] = useState(1);
  const ITEMS_PER_PAGE = 10;
  const totalPages = Math.ceil(persons.length / ITEMS_PER_PAGE);
  const paginated = persons.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  return (
    <SafeAreaView style={styles.container}>
      {/* Navbar */}
      <View style={styles.navbar}>
        <Text style={styles.navTitle}>San'atdagi hayot yo'lim</Text>
      </View>

      <View style={styles.body}>
        {/* Sidebar */}
        <View style={styles.sidebar}>
          <Text style={styles.sidebarTitle}>ISHTIROKCHILAR</Text>
          <ScrollView>
            {paginated.map((person) => (
              <TouchableOpacity
                key={person.id}
                onPress={() => setSelected(person)}
                style={[
                  styles.personItem,
                  selected?.id === person.id && styles.personItemActive,
                ]}
              >
                <Image source={{ uri: person.image }} style={styles.avatar} />
                <View>
                  <Text style={styles.personName}>{person.name}</Text>
                  <Text style={styles.personProf}>{person.profession}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Pagination */}
          <View style={styles.pagination}>
            {Array.from({ length: totalPages }, (_, i) => (
              <TouchableOpacity
                key={i}
                onPress={() => setPage(i + 1)}
                style={[styles.pageBtn, page === i + 1 && styles.pageBtnActive]}
              >
                <Text style={[styles.pageBtnText, page === i + 1 && styles.pageBtnTextActive]}>
                  {i + 1}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Main */}
        <ScrollView style={styles.main}>
          <Image source={{ uri: selected.image }} style={styles.mainImage} />
          <Text style={styles.mainProf}>{selected.profession}</Text>
          <Text style={styles.mainName}>{selected.name}</Text>
          <Text style={styles.mainTitle}>✦ {selected.title}</Text>
          <Text style={styles.mainText}>{selected.text}</Text>
        </ScrollView>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2024 San'atdagi hayot yo'lim</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fdf8f0" },
  navbar: { backgroundColor: "#78350f", padding: 16, alignItems: "center" },
  navTitle: { color: "#fef3c7", fontSize: 16, fontStyle: "italic" },
  body: { flex: 1, flexDirection: "row" },
  sidebar: { width: 150, backgroundColor: "#1c0a00", paddingTop: 8 },
  sidebarTitle: { color: "#92400e", fontSize: 9, letterSpacing: 2, paddingHorizontal: 8, marginBottom: 4 },
  personItem: { flexDirection: "row", alignItems: "center", gap: 6, padding: 8, borderLeftWidth: 3, borderLeftColor: "transparent" },
  personItemActive: { borderLeftColor: "#d97706", backgroundColor: "#78350f55" },
  avatar: { width: 32, height: 32, borderRadius: 16 },
  personName: { color: "#fef3c7", fontSize: 10, fontWeight: "bold" },
  personProf: { color: "#92400e", fontSize: 9 },
  pagination: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", padding: 8, gap: 4, borderTopWidth: 1, borderTopColor: "#3d1f00" },
  pageBtn: { width: 24, height: 24, borderRadius: 12, borderWidth: 1, borderColor: "#3d1f00", alignItems: "center", justifyContent: "center" },
  pageBtnActive: { backgroundColor: "#d97706", borderColor: "#d97706" },
  pageBtnText: { color: "#92400e", fontSize: 10 },
  pageBtnTextActive: { color: "#1c0a00" },
  main: { flex: 1, padding: 16 },
  mainImage: { width: 80, height: 80, borderRadius: 40, marginBottom: 8, borderWidth: 3, borderColor: "#d97706" },
  mainProf: { color: "#92400e", fontSize: 11, letterSpacing: 2, textTransform: "uppercase", marginBottom: 4 },
  mainName: { color: "#1c0a00", fontSize: 22, fontStyle: "italic", marginBottom: 4 },
  mainTitle: { color: "#78350f", fontSize: 15, fontWeight: "bold", marginBottom: 12 },
  mainText: { color: "#1c0a00", fontSize: 14, lineHeight: 24, backgroundColor: "white", padding: 16, borderRadius: 8, borderLeftWidth: 4, borderLeftColor: "#d97706" },
  footer: { backgroundColor: "#78350f", padding: 12, alignItems: "center" },
  footerText: { color: "#92400e", fontSize: 11 },
});