import { StyleSheet, View, Button, Text, TouchableOpacity } from "react-native";
import { useCameraPermission, useCameraDevice, useMicrophonePermission, Camera } from "react-native-vision-camera";
import React, { useRef } from "react";
import * as MediaLibrary from 'expo-media-library';
export default function Selfie (){
  const device = useCameraDevice('back')
  const { hasPermission, requestPermission } = useCameraPermission()
  const { hasPermission:hasPermissionMic, requestPermission:requestPermissionMic } = useMicrophonePermission()
  const {hasPermission:hasPermissionMedia, requestPermission:requestPermissionMedia} = MediaLibrary.usePermissions();
  const deviceMic = useCameraDevice('back')
  const camera = useRef(null)

  requestPermission()
  requestPermissionMic()
  function gravar(){
    camera.current?.startRecording({
    onRecordingFinished: (video) => MediaLibrary.createAssetAsync(video.path),
    onRecordingError: (error) => console.error(error)
  })
  }

  async function parar(){
    await camera.current?.stopRecording()
  }
  

  if (!hasPermission) 
    return 
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>No access to camera</Text>
      <Button title="Grant Permission" onPress={() => Camera.requestCameraPermission()} />
    </View>
  if (device == null) return <NoCameraDeviceError />
  return (
    <View style={styles.container}>
    <Camera
      style={StyleSheet.absoluteFill}
      photo={true}
      video={true}
      device={device}
      isActive={true}
      ref={camera}
    />

   <TouchableOpacity style={styles.botao_gravar} onPressIn={gravar} onPressOut={parar}/>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  botao_gravar: {
    width: 70,
    height: 70,
    borderRadius:20,
    borderColor: 'red',
    borderWidth: 6,
    backgroundColor: '#fff',
    position: 'absolute',
    bottom: 70,
  }
});