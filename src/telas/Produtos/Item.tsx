import React, {useState} from "react";
import { Card } from "react-native-paper";
import { View, TouchableOpacity, Modal, Image} from "react-native";
import { Ionicons } from "@expo/vector-icons";


import Texto from '../../componentes/Texto';
import styles from './estilosProdutos';

export default function Item({prod:{id,nome,imagem,descricao}}:any){
    
    const [statusModal, acaoAbreFecha] = useState(false)
    
    return <View>
                <Card mode='elevated' style={styles.card}> 
                    <Card.Content>
                        <Texto style={styles.nomeProduto}>{nome}</Texto>
                    </Card.Content>
                    <Card.Cover source={imagem} style={styles.imagem}/>
                    <Card.Actions>
                        <TouchableOpacity style={styles.botao} onPress={()=>acaoAbreFecha(true)}>
                            <Texto style={styles.textoBotao}>
                                <Ionicons name="caret-forward-outline" size={12} color="white"/> Sobre
                            </Texto>
                        </TouchableOpacity>
                    </Card.Actions>
                </Card>

                <Modal animationType="slide" transparent={true} visible={statusModal}>
                    <View style={styles.modalContainer}>
                        <View style={styles.modal}>
                            <Texto style={styles.nomeProduto}>{nome}</Texto>
                            <Texto style={styles.descProduto}>{descricao}</Texto>
                            <Image source={imagem} style={styles.imagemModal} resizeMode="contain"/>
                            <TouchableOpacity onPress={()=>acaoAbreFecha(false)}>
                                <Ionicons name="close" size={45} color="red"/>
                            </TouchableOpacity>
                        </View>
                    </View>
                </Modal>
           </View>
}