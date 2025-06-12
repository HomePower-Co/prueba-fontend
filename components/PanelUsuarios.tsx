import React, { useEffect } from 'react';
import axios from 'axios';
import { View, FlatList, Text, TextInput, TouchableOpacity, Dimensions, Modal, StyleSheet, ActivityIndicator } from 'react-native';
import Avatar from './Avatar';
import { useUserStore } from '../store/userStore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useThemeStore } from '../store/themeStore';

export default function PanelUsuarios() {
  const theme = useThemeStore((state) => state.theme);
  const isDark = theme === 'dark';
  const STORAGE_KEY = '@search_input';

  const {
    data,
    searchInput,
    loadingUsers,
    loadingDetails,
    selectedUser,
    modalVisible,
    setData,
    setSearchInput,
    setLoadingUsers,
    setLoadingDetails,
    setSelectedUser,
    setModalVisible,
    handleSearchChange,
  } = useUserStore();

  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/users')
      .then((response) => {
        setData(response.data);
        setTimeout(() => {
          setLoadingUsers(false);
          setLoadingDetails(false);
        }, 800);
      })
      .catch((error) => {
        console.error(error);
        setLoadingUsers(false);
      });
  }, []);

  useEffect(() => {
    const loadSearchInput = async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved !== null) setSearchInput(saved);
      } catch (e) {
        console.error('Error al cargar búsqueda:', e);
      }
    };
    loadSearchInput();
  }, []);

  const filteredData = data.filter((user) =>
    user.name.toLowerCase().includes(searchInput.toLowerCase()) ||
    user.email.toLowerCase().includes(searchInput.toLowerCase())
  );

  const renderItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={[styles.tarjeta, {
        backgroundColor: isDark ? 'rgba(25,25,25,0.95)' : '#f5f5f5',
        borderColor: '#bc9b2f'
      }]}
      onPress={() => {
        setSelectedUser(item);
        setModalVisible(true);
        setLoadingDetails(true);
        setTimeout(() => setLoadingDetails(false), 500);
      }}
    >
      <Avatar name={item.name} />
      <Text style={[styles.nombre, { color: isDark ? '#bc9b2f' : '#181818' }]}>👤 {item.name}</Text>
      <Text style={[styles.correo, { color: isDark ? '#ccc' : '#444' }]}>📧 {item.email.toLowerCase()}</Text>
      <Text style={styles.detalles}>Ver detalles 👁️‍🗨️</Text>
    </TouchableOpacity>
  );

  if (loadingUsers || loadingDetails) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: isDark ? '#0d0d0d' : '#fff' }}>
        <ActivityIndicator size="large" color="#bc9b2f" />
        <Text style={{ marginTop: 16, color: '#bc9b2f', fontSize: 16, fontWeight: 'bold' }}>
          {loadingUsers ? 'Cargando panel de usuarios...' : 'Cargando información adicional...'}
        </Text>
      </View>
    );
  }

  return (
    <>
      <Text style={[styles.title, { backgroundColor: isDark ? '#0d0d0d' : '#f2f2f2', color: '#bc9b2f' }]}>Bienvenido al panel de usuarios</Text>

      <View style={styles.searchContainer}>
        <TextInput
          style={[styles.searchInput, {
            borderColor: '#bc9b2f',
            color: isDark ? '#bc9b2f' : '#000'
          }]}
          placeholder="Buscar por nombre o email"
          placeholderTextColor={isDark ? '#888' : '#aaa'}
          value={searchInput}
          onChangeText={handleSearchChange}
          id='searchUsers'
        />
        {searchInput.length > 0 && (
          <TouchableOpacity onPress={() => handleSearchChange('')} style={styles.clearButton}>
            <Text style={{ color: '#bc9b2f', fontSize: 18, marginRight: 20 }}>✖</Text>
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        numColumns={2}
        contentContainerStyle={[styles.lista, { backgroundColor: isDark ? '#0d0d0d' : '#f2f2f2' }]}
      />

      {modalVisible && (
          <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={[styles.fondoModal, { backgroundColor: isDark ? 'rgba(0, 0, 0, 0.8)' : 'rgba(104, 104, 104, 0.8)' }]}>
            <View style={[styles.contenidoModal, { backgroundColor: isDark ? 'rgba(0, 0, 0, 0.8)' : '#fefefe' }]}>
              {selectedUser && (
                <>
                  <Avatar name={selectedUser.name} />
                  <Text style={[styles.tituloModal, { color: '#bc9b2f' }]}>{selectedUser.name}</Text>
                  <Text style={[styles.textoModal, { color: isDark ? '#fff' : '#222' }]}>📞 {selectedUser.phone}</Text>
                  <Text style={[styles.textoModal, { color: isDark ? '#fff' : '#222' }]}>🏠 {selectedUser.address.street}, {selectedUser.address.city}</Text>
                  <Text style={[styles.textoModal, { color: isDark ? '#fff' : '#222' }]}>🏢 {selectedUser.company.name}</Text>
                  <Text
                    style={[styles.detalles, { textAlign: 'center', marginTop: 20 }]}
                    onPress={() => setModalVisible(false)}
                  >
                    ⬅️ Regresar
                  </Text>
                </>
              )}
            </View>
          </View>
        </Modal>
      )}
    </>
  );
}

const { width } = Dimensions.get('window');
const tarjetaWidth = (width - 64) / 2;

const styles = StyleSheet.create({
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    paddingVertical: 16,
  },
  searchContainer: {
    position: 'relative',
    margin: 8,
    justifyContent: 'center',
  },
  searchInput: {
    height: 50,
    borderWidth: 1,
    borderRadius: 8,
    padding: 16,
    margin: 24,
  },
  clearButton: {
    position: 'absolute',
    right: 24,
    top: '50%',
    transform: [{ translateY: -12 }],
  },
  lista: {
    padding: 16,
  },
  nombre: {
    fontSize: 12,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  correo: {
    fontSize: 10,
    textAlign: 'center',
    marginVertical: 10,
  },
  detalles: {
    marginTop: 8,
    color: '#181818',
    backgroundColor: '#bc9b2f',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 6,
    fontSize: 12,
    fontWeight: 'bold',
    overflow: 'hidden',
  },
  tarjeta: {
    borderRadius: 12,
    padding: 12,
    margin: 8,
    width: tarjetaWidth,
    alignItems: 'center',
    borderWidth: 1,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 5,
  },
  fondoModal: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  contenidoModal: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    borderColor: '#bc9b2f',
    borderWidth: 1,
    borderRadius: 12,
    maxHeight: '50%',
  },
  tituloModal: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  textoModal: {
    fontSize: 12,
    marginBottom: 10,
  },
});
