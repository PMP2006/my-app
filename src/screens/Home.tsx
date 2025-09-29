import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';

export default function Home({ navigation }: any) {

  function navToCadastro(){
    navigation.navigate('cadastro');
  }
  function navToConta(){
    navigation.navigate('conta');
  }
  function navToServicos(){
    navigation.navigate('servicos');
  }


  return (
    <View style={styles.container}>
      <View style={styles.logoBox}>
        <Image source={require('../assets/img/bank.jpg')} style={styles.logo} />
        <Text style={styles.title}>Imagem com fundo :( </Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={navToServicos}>
        <Text style={styles.buttonText}>Serviços</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={navToConta}>
        <Text style={styles.buttonText}>Conta</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={navToCadastro}>
        <Text style={styles.link}>Ainda não tem conta?</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
  logoBox: { alignItems: 'center', marginBottom: 30 },
  logo: { width: 100, height: 100, resizeMode: 'contain' },
  title: { fontSize: 24, fontWeight: 'bold', marginTop: 10 },
  button: { backgroundColor: '#3c2c29', padding: 15, marginVertical: 8, borderRadius: 8, width: 200, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 16 },
  link: { marginTop: 15, color: 'blue', fontSize: 14 , },
});
