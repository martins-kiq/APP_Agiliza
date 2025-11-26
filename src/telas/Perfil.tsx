import React, { useState, useEffect } from "react";
import {
  StatusBar,
  StyleSheet,
  ScrollView,
  Image,
  View,
  TextInput,
  TouchableOpacity,
} from "react-native";

import Texto from "../componentes/Texto";
import { Ionicons } from "@expo/vector-icons";
import { useAudioPlayer } from "expo-audio";

export default function Perfil() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [isMuted, setIsMuted] = useState(true);

  const imagem = require("../../assets/perfil.webp");
  const audioSource = require("../../assets/elevador.mp3");

  const player = useAudioPlayer(audioSource);

  // impedir áudio ao iniciar
  useEffect(() => {
    try {
      player.pause();
      player.volume = 0;
    } catch (e) {
      console.log("Erro ao inicializar áudio:", e);
    }
  }, []);

  async function toggleAudio() {
    try {
      if (isMuted) {
        player.volume = 1; // <--- CORRETO
        await player.play();
      } else {
        player.volume = 0; // <--- CORRETO
        await player.pause();
      }
      setIsMuted(!isMuted);
    } catch (e) {
      console.log("Erro no toggle:", e);
    }
  }

  return (
    <ScrollView style={estilos.fundo}>
      <StatusBar barStyle="light-content" />

      <View style={estilos.circuloBranco}>
        <Image source={imagem} style={estilos.fotoPerfil} resizeMode="cover" />
      </View>

      <TextInput
        style={[estilos.nome, estilos.inputTexto]}
        value={nome}
        onChangeText={setNome}
        placeholder="Digite seu nome"
        placeholderTextColor="#ccc"
      />

      <View style={estilos.infoContainer}>
        <Texto style={estilos.label}>Email:</Texto>
        <View style={estilos.inputComIcone}>
          <Ionicons name="mail-outline" size={20} color="#ccc" style={estilos.icone} />
          <TextInput
            style={estilos.input}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            placeholder="Digite seu email"
            placeholderTextColor="#ccc"
          />
        </View>

        <Texto style={estilos.label}>WhatsApp:</Texto>
        <View style={estilos.inputComIcone}>
          <Ionicons
            name="logo-whatsapp"
            size={20}
            color="#ccc"
            style={estilos.icone}
          />
          <TextInput
            style={estilos.input}
            value={whatsapp}
            onChangeText={setWhatsapp}
            keyboardType="phone-pad"
            placeholder="Digite seu WhatsApp"
            placeholderTextColor="#ccc"
          />
        </View>
      </View>

      <TouchableOpacity onPress={toggleAudio}>
        <Texto style={estilos.botaoAudio}>
          {isMuted ? "Ativar áudio" : "Desativar áudio"}
        </Texto>
      </TouchableOpacity>
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  fundo: {
    flex: 1,
    backgroundColor: "#044ba5",
    paddingVertical: 20,
    paddingHorizontal: 16,
  },
  circuloBranco: {
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
    alignSelf: "center",
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
  },
  fotoPerfil: {
    width: 160,
    height: 160,
    borderRadius: 80,
  },
  nome: {
    textAlign: "center",
    color: "white",
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
  },
  infoContainer: {
    backgroundColor: "#ffffff20",
    borderRadius: 12,
    padding: 16,
  },
  label: {
    color: "#cccccc",
    fontSize: 14,
    marginTop: 10,
    marginBottom: 4,
  },
  inputComIcone: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
    marginBottom: 12,
  },
  icone: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    color: "white",
    fontSize: 18,
    paddingVertical: 4,
  },
  inputTexto: {
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
    marginHorizontal: 20,
    paddingVertical: 4,
  },
  botaoAudio: {
    color: "#fff",
    backgroundColor: "#022e6b",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    textAlign: "center",
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 20,
    alignSelf: "center",
  },
});
