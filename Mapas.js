import React from "react";
import { StyleSheet, Text, View, SafeAreaView, Button } from "react-native";
import MapView from 'react-native-maps'

export default function Mapas(){
    return(
        <SafeAreaView style={estilo.tela}>
            <MapView
            style={StyleSheet.absoluteFill}
            initialRegion={{
                latitude: -23.550520,
                longitude: -46.633308,
                latitudeDelta: 0.0922,
                longitudeDelta: 0.0421,
            }}
            />
            
        </SafeAreaView>
    )
}     

const estilo = StyleSheet.create({
    tela: {
        flex: 1,
    }
    })