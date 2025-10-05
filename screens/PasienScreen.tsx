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
import pasienService from '../services/pasienService';

const PasienScreen = () => {
  const [pasiens, setPasiens] = useState<any[]>([]);
  const [namaPasien, setNamaPasien] = useState('');
  const [tanggalLahir, setTanggalLahir] = useState('');
  const [alamat, setAlamat] = useState('');
  const [noHp, setNoHp] = useState('');
  const [editId, setEditId] = useState<number | null>(null);

  const fetchPasiens = async () => {
    try {
      const res = await pasienService.getAll();
      setPasiens(res.data.data || []);
    } catch (error) {
      console.log('Fetch error:', error);
    }
  };

  useEffect(() => {
    fetchPasiens();
  }, []);

  const handleSubmit = async () => {
    const payload = { 
      namaPasien, 
      tanggalLahir, 
      alamat, 
      noHp 
    };

    try {
      if (editId) {
        await pasienService.update(editId, payload);
      } else {
        await pasienService.create(payload);
      }
      await fetchPasiens();
      resetForm();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (pasien: any) => {
    setEditId(pasien.id);
    setNamaPasien(pasien.namaPasien);
    setTanggalLahir(pasien.tanggalLahir);
    setAlamat(pasien.alamat);
    setNoHp(pasien.noHp);
  };

  const handleDelete = async (id: number) => {
    try {
      await pasienService.delete(id);
      fetchPasiens();
    } catch (err) {
      console.error(err);
    }
  };

  const resetForm = () => {
    setEditId(null);
    setNamaPasien('');
    setTanggalLahir('');
    setAlamat('');
    setNoHp('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Form Pasien</Text>

      <TextInput
        style={styles.input}
        placeholder="Nama Pasien"
        value={namaPasien}
        onChangeText={setNamaPasien}
      />
      <TextInput
        style={styles.input}
        placeholder="Tanggal Lahir (YYYY-MM-DD)"
        value={tanggalLahir}
        onChangeText={setTanggalLahir}
      />
      <TextInput
        style={styles.input}
        placeholder="Alamat"
        value={alamat}
        onChangeText={setAlamat}
      />
      <TextInput
        style={styles.input}
        placeholder="Nomor HP"
        value={noHp}
        onChangeText={setNoHp}
        keyboardType="phone-pad"
      />

      <Button title={editId ? 'Update Pasien' : 'Tambah Pasien'} onPress={handleSubmit} />

      <FlatList
        data={pasiens}
        keyExtractor={(item) => item.id.toString()}
        style={{ marginTop: 20 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.nama}>{item.namaPasien}</Text>
            <Text>Tanggal Lahir: {item.tanggalLahir}</Text>
            <Text>Alamat: {item.alamat}</Text>
            <Text>HP: {item.noHp}</Text>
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

export default PasienScreen;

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
