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
import ruanganService from '../services/ruanganService';

const RuanganScreen = () => {
  const [ruangans, setRuangans] = useState<any[]>([]);
  const [namaRuangan, setNamaRuangan] = useState('');
  const [kapasitas, setKapasitas] = useState('');
  const [lokasi, setLokasi] = useState('');
  const [editId, setEditId] = useState<number | null>(null);

  const fetchRuangans = async () => {
    try {
      const res = await ruanganService.getAll();
      setRuangans(res.data.data || []);
    } catch (error) {
      console.log('Fetch error:', error);
    }
  };

  useEffect(() => {
    fetchRuangans();
  }, []);

  const handleSubmit = async () => {
    const payload = {
      namaRuangan,
      kapasitas: Number(kapasitas),
      lokasi,
    };

    try {
      if (editId) {
        await ruanganService.update(editId, payload);
      } else {
        await ruanganService.create(payload);
      }
      await fetchRuangans();
      resetForm();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (ruangan: any) => {
    setEditId(ruangan.id);
    setNamaRuangan(ruangan.namaRuangan);
    setKapasitas(String(ruangan.kapasitas));
    setLokasi(ruangan.lokasi);
  };

  const handleDelete = async (id: number) => {
    try {
      await ruanganService.delete(id);
      fetchRuangans();
    } catch (err) {
      console.error(err);
    }
  };

  const resetForm = () => {
    setEditId(null);
    setNamaRuangan('');
    setKapasitas('');
    setLokasi('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Form Ruangan</Text>

      <TextInput
        style={styles.input}
        placeholder="Nama Ruangan"
        value={namaRuangan}
        onChangeText={setNamaRuangan}
      />
      <TextInput
        style={styles.input}
        placeholder="Kapasitas"
        value={kapasitas}
        onChangeText={setKapasitas}
        keyboardType="numeric"
      />
      <TextInput
        style={styles.input}
        placeholder="Lokasi"
        value={lokasi}
        onChangeText={setLokasi}
      />

      <Button title={editId ? 'Update Ruangan' : 'Tambah Ruangan'} onPress={handleSubmit} />

      <FlatList
        data={ruangans}
        keyExtractor={(item) => item.id.toString()}
        style={{ marginTop: 20 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.nama}>{item.namaRuangan}</Text>
            <Text>Kapasitas: {item.kapasitas}</Text>
            <Text>Lokasi: {item.lokasi}</Text>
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

export default RuanganScreen;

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
