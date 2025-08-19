import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, Button, TouchableOpacity, Alert, TextInput } from 'react-native';

export default function Cep() {

  const [cep, pegaCep] = useState('')
  const [dados, pegaDados] = useState('')

  async function buscarCep(){
    const consulta = await fetch('https://viacep.com.br/ws/'+cep+'/json/')
    const resposta = await consulta.json()
    pegaDados (resposta)
  }

  return (
    <View style={styles.container}>
      <Text>CONSULTA DE CEP</Text>
      <TextInput style={styles.caixinha} value={cep} onChangeText={(cep)=>pegaCep(cep)}/>
      <Button title="Pesquisar" buttonStyle={styles.botao} onPress={buscarCep}/>
    

      <View>
      <Text>Bairro: <Text>{dados.bairro}</Text></Text>
      <Text>Cidade: <Text>{dados.localidade}</Text></Text>
      <Text>Logradouro: <Text>{dados.logradouro}</Text></Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingTop:160
  },

  caixinha:{
    width:300,
    backgroundColor: "#ddd",
    padding:10
  }
});
