import React, { useState } from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";
import { CameraView, CameraType, useCameraPermissions } from "expo-camera";
import { Ionicons } from "@expo/vector-icons";
import Texto from "../componentes/Texto"; // seu componente customizado


export default function CameraScreen() {
  const [facing, setFacing] = useState<CameraType>("back");
  const [permission, requestPermission] = useCameraPermissions();

  if (!permission || !permission.granted) {
    return (
      <View style={estilos.container}>
        <Texto style={estilos.message}>
          Precisamos da sua autorização para exibir a câmera
        </Texto>
        <TouchableOpacity onPress={requestPermission} style={estilos.botao}>
          <Texto style={estilos.textoBotao}>Permitir</Texto>
        </TouchableOpacity>
      </View>
    );
  }

  function toggleCameraType() {
    setFacing((current) => (current === "back" ? "front" : "back"));
  }

  return (
    <View style={estilos.container}>
      <CameraView style={estilos.camera} facing={facing}>
        <View style={estilos.cameraContainer}>
          <TouchableOpacity
            style={estilos.cameraVirarBotao}
            onPress={toggleCameraType}
          >
            <Ionicons name="camera-reverse" size={32} color="white" />
          </TouchableOpacity>
        </View>
      </CameraView>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
  },
  message: {
    color: "white",
    fontSize: 18,
    textAlign: "center",
    marginBottom: 20,
  },
  botao: {
    backgroundColor: "white",
    padding: 12,
    borderRadius: 8,
  },
  textoBotao: {
    color: "#044ba5",
    fontWeight: "bold",
  },
  camera: {
    width: 300,
    height: 400,
    borderRadius: 12,
    overflow: "hidden",
  },
  cameraContainer: {
    flex: 1,
    backgroundColor: "transparent",
    justifyContent: "flex-end",
    alignItems: "center",
    paddingBottom: 10,
  },
  cameraVirarBotao: {
    backgroundColor: "#00000088",
    padding: 12,
    borderRadius: 50,
  },
});