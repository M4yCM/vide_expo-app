import React from "react";
import { Text, View, StyleSheet, Button, TextInput, SafeAreaView } from "react-native";

export default function Google(){

    async function mostrarInfo(){
        const consulta = await fetch('https://www.googleapis.com/userinfo/v2/me',{
            headers: {Authorization: 'AIzaSyBPfEOGxVgJHdhRbjysbc0YU1zSeJXvgv8'}})
        const resposta = consulta.json
        console.log(resposta)
    }

    return(
        <SafeAreaView style={estilo.tela}>
            <Text>Faça login com o Google</Text>
            <Button title="Entrar com o Google" onPress={mostrarInfo}/>
        </SafeAreaView>
    )


}

const estilo = StyleSheet.create({
    tela:{
        padding:20,
        flex:1,
        alignItems:'center'
    }
})