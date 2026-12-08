import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View, ScrollView, SafeAreaView, Platform, KeyboardAvoidingView } from 'react-native';
import { StatusBar } from 'expo-status-bar';

// Tambah konversi baru cukup satu baris di sini! 🌈
// Setiap item perlu fungsi hitung maju dan hitung balik.
const KONVERSI = [
  { id: 'km-mil', emoji: '🚗', label: 'Km ke Mil', satuanAsal: 'km', satuanHasil: 'mil', hitung: (x) => x * 0.621371, hitungBalik: (x) => x / 0.621371 },
  { id: 'kg-lb', emoji: '⚖️', label: 'Kg ke Pon', satuanAsal: 'kg', satuanHasil: 'lb', hitung: (x) => x * 2.20462, hitungBalik: (x) => x / 2.20462 },
  { id: 'c-f', emoji: '🌡️', label: '°C ke °F', satuanAsal: '°C', satuanHasil: '°F', hitung: (x) => (x * 9) / 5 + 32, hitungBalik: (x) => ((x - 32) * 5) / 9 },
  { id: 'm-ft', emoji: '🦶', label: 'Meter ke Kaki', satuanAsal: 'm', satuanHasil: 'ft', hitung: (x) => x * 3.28084, hitungBalik: (x) => x / 3.28084 },
  { id: 'l-gal', emoji: '🪣', label: 'Liter ke Galon', satuanAsal: 'L', satuanHasil: 'gal', hitung: (x) => x * 0.264172, hitungBalik: (x) => x / 0.264172 },
  { id: 'cm-inch', emoji: '📏', label: 'Cm ke Inci', satuanAsal: 'cm', satuanHasil: 'inci', hitung: (x) => x / 2.54, hitungBalik: (x) => x * 2.54 },
  { id: 'g-oz', emoji: '🍪', label: 'Gram ke Ons', satuanAsal: 'g', satuanHasil: 'oz', hitung: (x) => x / 28.3495, hitungBalik: (x) => x * 28.3495 },
  { id: 'min-hour', emoji: '⏰', label: 'Menit ke Jam', satuanAsal: 'menit', satuanHasil: 'jam', hitung: (x) => x / 60, hitungBalik: (x) => x * 60 },
  { id: 'c-k', emoji: '🧊', label: '°C ke Kelvin', satuanAsal: '°C', satuanHasil: 'K', hitung: (x) => x + 273.15, hitungBalik: (x) => x - 273.15 },
  { id: 'ml-cup', emoji: '🥤', label: 'ml ke Cangkir', satuanAsal: 'ml', satuanHasil: 'cup', hitung: (x) => x / 240, hitungBalik: (x) => x * 240 },
  { id: 'mb-gb', emoji: '💾', label: 'MB ke GB', satuanAsal: 'MB', satuanHasil: 'GB', hitung: (x) => x / 1024, hitungBalik: (x) => x * 1024 },
  { id: 'day-hour', emoji: '🌙', label: 'Hari ke Jam', satuanAsal: 'hari', satuanHasil: 'jam', hitung: (x) => x * 24, hitungBalik: (x) => x / 24 },
];

export default function App() {
  const [angka, setAngka] = useState('');
  const [pilihan, setPilihan] = useState(KONVERSI[0]);
  const [terbalik, setTerbalik] = useState(false);
  const [hasil, setHasil] = useState(null);
  const [pesan, setPesan] = useState('');

  const satuanAsal = terbalik ? pilihan.satuanHasil : pilihan.satuanAsal;
  const satuanHasil = terbalik ? pilihan.satuanAsal : pilihan.satuanHasil;

  const pilihKonversi = (item) => {
    setPilihan(item);
    setTerbalik(false);
    setHasil(null);
    setPesan('');
  };

  const tukarArah = () => {
    setTerbalik((arahSekarang) => !arahSekarang);
    setHasil(null);
    setPesan('');
  };

  const hitung = () => {
    const teks = angka.trim();

    if (teks === '' || !/^[-+]?(\d+[.,]?\d*|[.,]\d+)$/.test(teks)) {
      setHasil(null);
      setPesan('Ups! 🙀 Itu bukan angka, Kak. Coba isi angka dulu yaa 🥺👉👈');
      return;
    }

    const nilai = Number(teks.replace(',', '.'));

    if (!Number.isFinite(nilai)) {
      setHasil(null);
      setPesan('Ups! 🙀 Itu bukan angka, Kak. Coba isi angka dulu yaa 🥺👉👈');
      return;
    }

    const nilaiHasil = terbalik ? pilihan.hitungBalik(nilai) : pilihan.hitung(nilai);
    setHasil(nilaiHasil.toFixed(2));
    setPesan('');
  };

  const hapus = () => {
    setAngka('');
    setHasil(null);
    setPesan('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.wrapper}>
            <View style={styles.header}>
              <Text style={styles.emojiJudul}>🐰💐🧸</Text>
              <Text style={styles.judul}>Si Imut Tukang Konversi</Text>
              <Text style={styles.slogan}>Math jadi gampang, hati jadi senang! 🌈</Text>
            </View>

            <View style={styles.kartuPilihan}>
              <View style={styles.kepalaPilihan}>
                <Text style={styles.labelJudul}>Pilih konversi</Text>
                <Text style={styles.panduan}>Geser untuk lihat lainnya →</Text>
              </View>

              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.barisPilihan}
              >
                {KONVERSI.map((item) => {
                  const aktif = pilihan.id === item.id;
                  const labelTombol = aktif && terbalik
                    ? `${item.satuanHasil} ke ${item.satuanAsal}`
                    : item.label;

                  return (
                    <TouchableOpacity
                      key={item.id}
                      activeOpacity={0.72}
                      style={[styles.tombolPilihan, aktif && styles.tombolAktif]}
                      onPress={() => pilihKonversi(item)}
                    >
                      <Text style={styles.emojiPilihan}>{item.emoji}</Text>
                      <Text style={[styles.teksPilihan, aktif && styles.teksPilihanAktif]}>
                        {labelTombol}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </ScrollView>
            </View>

            <TouchableOpacity style={styles.tombolTukar} activeOpacity={0.75} onPress={tukarArah}>
              <Text style={styles.teksTombolTukar}>Tukar Arah 🔄</Text>
            </TouchableOpacity>

            <View style={styles.kartuMasukan}>
              <View style={styles.arahBaris}>
                <View style={styles.kapsulArah}><Text style={styles.teksArah}>{satuanAsal}</Text></View>
                <Text style={styles.panahArah}>➜</Text>
                <View style={[styles.kapsulArah, styles.kapsulHasil]}><Text style={styles.teksArah}>{satuanHasil}</Text></View>
              </View>

              <Text style={styles.label}>Masukkan angka ✏️</Text>
              <TextInput
                style={styles.input}
                value={angka}
                onChangeText={(teks) => {
                  setAngka(teks);
                  setHasil(null);
                  setPesan('');
                }}
                keyboardType="decimal-pad"
                placeholder="Contoh: 10"
                placeholderTextColor="#A78F9F"
                selectionColor="#DA93B1"
              />

              <TouchableOpacity style={styles.tombolHitung} activeOpacity={0.78} onPress={hitung}>
                <Text style={styles.teksTombolHitung}>Hitung Dong! 🪄</Text>
              </TouchableOpacity>

              {pesan !== '' && (
                <View style={styles.kotakPeringatan}>
                  <Text style={styles.emojiPeringatan}>🙈</Text>
                  <Text style={styles.teksPeringatan}>{pesan}</Text>
                </View>
              )}

              {hasil !== null && pesan === '' && (
                <View style={styles.kotakHasil}>
                  <Text style={styles.confetti}>🎊🎉🎊</Text>
                  <Text style={styles.labelHasil}>Taraaa! Hasilnya adalah ... 🥳</Text>
                  <Text style={styles.hasil}>{hasil} {satuanHasil}</Text>
                </View>
              )}

              <TouchableOpacity style={styles.tombolHapus} activeOpacity={0.75} onPress={hapus}>
                <Text style={styles.teksHapus}>Bersihkan papan 🧽</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.footer}>dibuat dengan peluk peluk & permen 🍬</Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FBF6FA' },
  scrollContent: { flexGrow: 1, paddingHorizontal: 16, paddingTop: 12, paddingBottom: 24 },
  wrapper: { width: '100%', maxWidth: 560, alignSelf: 'center' },
  header: { alignItems: 'center', marginBottom: 18 },
  emojiJudul: { fontSize: 34, marginBottom: 4 },
  judul: { fontSize: 27, lineHeight: 34, fontWeight: '900', textAlign: 'center', color: '#644A6B' },
  slogan: { marginTop: 5, fontSize: 14, fontWeight: '700', color: '#9A6F8A', textAlign: 'center' },
  kartuPilihan: { backgroundColor: '#F2E9FB', borderRadius: 22, borderWidth: 1, borderColor: '#E2D1EE', paddingVertical: 14, marginBottom: 10 },
  kepalaPilihan: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 14, marginBottom: 10 },
  labelJudul: { fontSize: 16, fontWeight: '900', color: '#664D6D' },
  panduan: { fontSize: 11, fontWeight: '700', color: '#A184A5' },
  barisPilihan: { paddingHorizontal: 14, gap: 8 },
  tombolPilihan: { width: 118, height: 82, justifyContent: 'center', backgroundColor: '#FFFFFF', borderRadius: 17, borderWidth: 1.5, borderColor: '#E7D6E7', padding: 8, alignItems: 'center' },
  tombolAktif: { backgroundColor: '#F6B8D0', borderColor: '#EA96B5', shadowColor: '#9D6682', shadowOpacity: 0.16, shadowRadius: 5, elevation: 3 },
  emojiPilihan: { fontSize: 21, marginBottom: 4 },
  teksPilihan: { color: '#674F6B', fontSize: 12, lineHeight: 16, fontWeight: '800', textAlign: 'center' },
  teksPilihanAktif: { color: '#533A59' },
  tombolTukar: { alignSelf: 'center', backgroundColor: '#DCEFE4', borderRadius: 18, borderWidth: 1.5, borderColor: '#BBDDCB', paddingVertical: 10, paddingHorizontal: 18, marginBottom: 10 },
  teksTombolTukar: { color: '#4B6959', fontWeight: '900', fontSize: 14 },
  kartuMasukan: { backgroundColor: '#FFF5DE', borderRadius: 24, borderWidth: 1, borderColor: '#EFDDAF', padding: 16 },
  arahBaris: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginBottom: 14 },
  kapsulArah: { minWidth: 82, alignItems: 'center', backgroundColor: '#EEE4FA', borderRadius: 14, borderWidth: 1, borderColor: '#DCCBED', paddingVertical: 8, paddingHorizontal: 10 },
  kapsulHasil: { backgroundColor: '#DCF1E5', borderColor: '#BDE1CA' },
  teksArah: { color: '#62506A', fontWeight: '900' },
  panahArah: { fontSize: 21, marginHorizontal: 12, color: '#D58BA8' },
  label: { fontSize: 15, color: '#725A69', fontWeight: '900', marginBottom: 8 },
  input: { borderWidth: 1.5, borderColor: '#EDBDD1', borderRadius: 16, backgroundColor: '#FFFFFF', paddingHorizontal: 16, paddingVertical: 13, fontSize: 21, color: '#59485B', marginBottom: 12 },
  tombolHitung: { backgroundColor: '#F2A7C3', borderRadius: 17, borderBottomWidth: 4, borderBottomColor: '#D989A7', paddingVertical: 13, alignItems: 'center', marginBottom: 12 },
  teksTombolHitung: { color: '#553E5A', fontSize: 17, fontWeight: '900' },
  kotakPeringatan: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFE4EA', borderRadius: 16, borderWidth: 1, borderColor: '#F1B3C1', padding: 12, marginBottom: 10 },
  emojiPeringatan: { fontSize: 23, marginRight: 8 },
  teksPeringatan: { flex: 1, color: '#80485A', fontSize: 14, lineHeight: 20, fontWeight: '800' },
  kotakHasil: { backgroundColor: '#E5F3EA', borderRadius: 18, borderWidth: 1.5, borderColor: '#C3DFC9', padding: 14, marginBottom: 10, alignItems: 'center' },
  confetti: { fontSize: 18, marginBottom: 3 },
  labelHasil: { color: '#557565', fontSize: 13, fontWeight: '900', textAlign: 'center' },
  hasil: { fontSize: 32, lineHeight: 40, fontWeight: '900', color: '#456C5A', textAlign: 'center' },
  tombolHapus: { alignSelf: 'center', paddingVertical: 7, paddingHorizontal: 12 },
  teksHapus: { color: '#A45E72', fontWeight: '900' },
  footer: { textAlign: 'center', color: '#B48BA2', fontSize: 11, fontWeight: '700', marginTop: 14 },
});

