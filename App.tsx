import React from "react";
import { useFonts, 
         Montserrat_400Regular, 
         Montserrat_700Bold } 
         from "@expo-google-fonts/montserrat";
import { View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import SobreNos from "./src/telas/SobreNos";


import Perfil from "./src/telas/Perfil";

import Camera from "./src/telas/Camera";

import Supa from "./src/telas/ListaProdutos/index";

//Menu PRODUTOS
import Produto from './src/telas/Produtos';
import MockProdutos from './src/mocks/listaProduto';

function MenuProdutos(){
  return <Produto {...MockProdutos} />
}

//Configuração do Menu
const Tab = createBottomTabNavigator();

function Menu() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: any;

          if (route.name === "Sobre Nós") {
            iconName = focused ? "home" : "home-outline";
          } else if (route.name === "Produtos") {
            iconName = focused ? "basket" : "basket-outline";
          } else if (route.name === "Admin") {
            iconName = focused ? "settings" : "settings-outline";
          } else if (route.name === "Perfil") {
            iconName = focused ? "person" : "person-outline";
          } else if (route.name === "Camera") {
            iconName = focused ? "camera" : "camera-outline";
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: "black",
        tabBarInactiveTintColor: "gray",
        headerShown: false,
      })}
    >
      <Tab.Screen name="Sobre Nós" component={SobreNos} />
      <Tab.Screen name="Produtos" component={MenuProdutos} />
      <Tab.Screen name="Admin" component={Supa} />
      <Tab.Screen name="Perfil" component={Perfil} />
      <Tab.Screen name="Camera" component={Camera} />
    </Tab.Navigator>
  );
}

export default function App() {

  //Configuração da fonte para o app
  const [fonteCarregada] = useFonts({"FonteRegular": Montserrat_400Regular,
                                     "FonteBold": Montserrat_700Bold});

  //Verifica se a fonte foi carregada, se não, não exibe nada
  if(!fonteCarregada){
    return <View/>
  }

  return <NavigationContainer>
              <Menu />
        </NavigationContainer>
}