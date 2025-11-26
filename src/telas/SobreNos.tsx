import React, { useState } from "react";
import { StatusBar, StyleSheet, ScrollView, Image, View, TextInput, ActivityIndicator } from "react-native";
import { useVideoPlayer, VideoView } from "expo-video";

import Texto from "../componentes/Texto";

export default function SobreNos() {
  const [cidade, setCidade] = useState("");
  const [clima, setClima] = useState(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");

  const player = useVideoPlayer(require("../../assets/loja.mp4"), (player) => {
    player.loop = true;
  });

  // Buscar clima
  async function buscarClima() {
    if (!cidade.trim()) return;

    try {
      setCarregando(true);
      setErro("");
      setClima(null);

      // 1. Buscar latitude/longitude da cidade
      const geoResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${cidade}&count=1&language=pt`
      );
      const geoData = await geoResponse.json();

      if (!geoData.results || geoData.results.length === 0) {
        setErro("Cidade não encontrada.");
        setCarregando(false);
        return;
      }

      const { latitude, longitude } = geoData.results[0];

      // 2. Buscar clima usando lat/long
      const climaResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
      );

      const climaData = await climaResponse.json();
      setClima(climaData.current_weather);
    } catch (e) {
      setErro("Erro ao buscar clima.");
    }

    setCarregando(false);
  }

  return (
    <View style={estilos.fundo}>
      <StatusBar barStyle="light-content" />
      <ScrollView
        contentContainerStyle={estilos.container}
        showsVerticalScrollIndicator={false}
      >
        <Image
          source={require("../../assets/logoVDD.png")}
          style={estilos.logo}
          resizeMode="contain"
        />

        <Texto style={estilos.titulo}>Sobre o Agiliza</Texto>

        <Texto style={estilos.texto_sobre}>
          O Agiliza é a sua loja de confiança para todos os itens de construção,
          oferecendo materiais de alta qualidade para profissionais e apaixonados por reformas.
          {"\n\n"}
          Com uma ampla variedade de produtos, desde cimento, tijolos e ferramentas até acabamentos,
          nossa missão é garantir que sua obra seja feita com os melhores materiais do mercado.
          {"\n\n"}
          Atendimento especializado, preços competitivos e entrega rápida fazem da Agiliza
          a escolha certa para quem busca eficiência e segurança em cada etapa da construção.
          {"\n\n"}
          Venha conhecer nossa loja e descubra como facilitar seu trabalho com produtos confiáveis,
          ajudando você a construir sonhos com solidez e qualidade.
        </Texto>

        {/* -------- API DO CLIMA -------- */}
        <Texto style={estilos.subtitulo}>Consultar Clima</Texto>

        <TextInput
          placeholder="Digite o nome da cidade"
          placeholderTextColor="#bfc9d6"
          style={estilos.input}
          value={cidade}
          onChangeText={setCidade}
          onSubmitEditing={buscarClima}
        />

        {carregando && <ActivityIndicator size="large" color="#fff" />}

        {erro !== "" && (
          <Texto style={{ color: "yellow", marginTop: 10 }}>{erro}</Texto>
        )}

        {clima && (
          <View style={estilos.cardClima}>
            <Texto style={estilos.climaTexto}>
              🌡 Temperatura: {clima.temperature}°C
            </Texto>
            <Texto style={estilos.climaTexto}>
              💨 Vento: {clima.windspeed} km/h
            </Texto>
          </View>
        )}

        {/* -------- VIDEO -------- */}
        <VideoView
          player={player}
          style={estilos.video}
          allowsFullscreen
          allowsPictureInPicture
        />
      </ScrollView>
    </View>
  );
}

const estilos = StyleSheet.create({
  fundo: {
    flex: 1,
    backgroundColor: "#033a87",
  },
  container: {
    paddingVertical: 30,
    paddingHorizontal: 16,
    alignItems: "center",
  },
  logo: {
    width: 180,
    height: 180,
    marginBottom: 20,
    borderRadius: 16,
  },
  titulo: {
    fontSize: 28,
    fontWeight: "700",
    color: "white",
    marginBottom: 20,
    textAlign: "center",
    paddingHorizontal: 8,
  },
  subtitulo: {
    fontSize: 22,
    fontWeight: "600",
    color: "#fff",
    marginTop: 20,
    marginBottom: 10,
  },
  texto_sobre: {
    color: "#d6dce1",
    fontSize: 18,
    lineHeight: 28,
    textAlign: "justify",
    marginBottom: 30,
  },
  input: {
    width: "90%",
    height: 50,
    backgroundColor: "#1d4f9e",
    borderRadius: 10,
    paddingHorizontal: 16,
    color: "white",
    fontSize: 18,
    marginBottom: 10,
  },
  cardClima: {
    width: "90%",
    backgroundColor: "#0a2b63",
    padding: 15,
    borderRadius: 12,
    marginTop: 10,
  },
  climaTexto: {
    color: "white",
    fontSize: 18,
  },
  video: {
    width: 350,
    height: 275,
    alignSelf: "center",
    marginTop: 20,
  },
});
