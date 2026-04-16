import { useState } from 'react';
import { StyleSheet, Text, Touchable, TouchableOpacity,} from 'react-native';
import { ScrollView, TextInput, View } from 'react-native-web';

function ColocarDados({dados}){
  if(!dados) {return;}
  if(dados.logradouro = null) { return(<View><Text>Cep inválido</Text></View>)}
  return (
    <View>
    <Text>{dados.logradouro}</Text>
    <Text>{dados.bairro}</Text>
    <Text>{dados.estado}</Text>
    </View>
  )
}
export default function App() {
  const [cep,onchangeCEP] = useState("")
  const [cepBuscado,onchangeCepBuscado] = useState("")

  async function carregaCEP(){
    if(!cep){return;}
      if(cep.length!=8){return;}
      const response = await fetch(`https://viacep.com.br/ws/${cep}/json`);
      const data = await response.json();
      onchangeCepBuscado (data); 
    }
  

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style = {styles.Titulo}>Busca CEP</Text>
      <TextInput style ={styles.Cep}
        onChangeText={onchangeCEP}
        value={cep}
        placeholder="digite seu CEP"
        keyboardType='numeric'
      />
      <TouchableOpacity style = {styles.Atualizar} onPress={carregaCEP}>      
       <Text style={styles.textoAtualizar}> Atualizar</Text> 
      </TouchableOpacity>
      <ColocarDados dados = {cepBuscado}/>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    gap: '50px',
    backgroundColor: '#fff',
  },
  Cep: {
    borderWidth: 1,
    textAlign:'center',
  },

  Atualizar: {
    borderRadius: '5px',
    width: "15%",
    backgroundColor: "#888888",
  },
  textoAtualizar: {
    textAlign: 'center'
  }
});
