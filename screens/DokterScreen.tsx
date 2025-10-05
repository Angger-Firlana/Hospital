import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import dokterService from '../services/dokterService';

const DokterScreen = () => {
  const [dokters, setDokters] = useState<any[]>([]);
  const [namaDokter, setNamaDokter] = useState('');
  const [spesialisasi, setSpesialisasi] = useState('');
  const [tanggalLahir, setTanggalLahir] = useState('');
  const [jamPraktik, setJamPraktik] = useState('');
  const [idRuangan, setIdRuangan] = useState('');
  const [editId, setEditId] = useState<number | null>(null);

  const fetchDokters = async () => {
    try {
      const res = await dokterService.getAll();
      setDokters(res.data.data || []);
    } catch (error) {
      console.log('Fetch error:', error);
    }
  };

  useEffect(() => {
    fetchDokters();
  }, []);

  const handleSubmit = async () => {
    const payload = {
      user_id: 1,
      namaDokter,
      spesialisasi,
      tanggalLahir,
      id_ruangan: Number(idRuangan),
      jamPraktik: Number(jamPraktik),
    };

    try {
      if (editId) {
        await dokterService.update(editId, payload);
      } else {
        await dokterService.create(payload);
      }
      await fetchDokters();
      resetForm();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (dokter: any) => {
    setEditId(dokter.id);
    setNamaDokter(dokter.namaDokter);
    setSpesialisasi(dokter.spesialisasi);
    setTanggalLahir(dokter.tanggalLahir);
    setIdRuangan(String(dokter.id_ruangan));
    setJamPraktik(String(dokter.jamPraktik));
  };

  const handleDelete = async (id: number) => {
    try {
      await dokterService.delete(id);
      fetchDokters();
    } catch (err) {
      console.error(err);
    }
  };

  const resetForm = () => {
    setEditId(null);
    setNamaDokter('');
    setSpesialisasi('');
    setTanggalLahir('');
    setIdRuangan('');
    setJamPraktik('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Form Dokter</Text>

      <TextInput
        style={styles.input}
        placeholder="Nama Dokter"
        value={namaDokter}
        onChangeText={setNamaDokter}
      />
      <TextInput
        style={styles.input}
        placeholder="Spesialisasi"
        value={spesialisasi}
        onChangeText={setSpesialisasi}
      />
      <TextInput
        style={styles.input}
        placeholder="Tanggal Lahir (YYYY-MM-DD)"
        value={tanggalLahir}
        onChangeText={setTanggalLahir}
      />
      <TextInput
        style={styles.input}
        placeholder="ID Ruangan"
        value={idRuangan}
        onChangeText={setIdRuangan}
        keyboardType="numeric"
      />
      <TextInput
        style={styles.input}
        placeholder="Jam Praktik"
        value={jamPraktik}
        onChangeText={setJamPraktik}
        keyboardType="numeric"
      />

      <Button title={editId ? 'Update Dokter' : 'Tambah Dokter'} onPress={handleSubmit} />

      <FlatList
        data={dokters}
        keyExtractor={(item) => item.id.toString()}
        style={{ marginTop: 20 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.nama}>{item.namaDokter}</Text>
            <Text>{item.spesialisasi}</Text>
            <View style={styles.row}>
              <TouchableOpacity onPress={() => handleEdit(item)}>
                <Text style={styles.btnEdit}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => handleDelete(item.id)}>
                <Text style={styles.btnDelete}>Hapus</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
};

export default DokterScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  header: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 8,
    padding: 8,
    marginBottom: 10,
  },
  card: {
    padding: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    marginBottom: 10,
  },
  nama: { fontSize: 16, fontWeight: 'bold' },
  row: { flexDirection: 'row', marginTop: 5, gap: 10 },
  btnEdit: { color: 'blue' },
  btnDelete: { color: 'red' },
});
