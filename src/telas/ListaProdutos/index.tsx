import React, { useState, useEffect } from 'react';
import { View, TextInput, FlatList, TouchableOpacity, Image, Alert, StatusBar } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { supabase } from '../../../utils/supabase';

import Texto from '../../componentes/Texto';
import styles from './estilosListaProdutos';

export default function Index() {
  const [produtos, setProdutos] = useState([]);
  const [nome, setNome] = useState('');
  const [descricao, setDescricao] = useState('');
  const [imagem, setImagem] = useState('');
  const [preco, setPreco] = useState('');
  const [ativo, setAtivo] = useState(true);
  const [editandoId, setEditandoId] = useState(null);

  // 📌 Carrega todos os produtos
  async function carregarProdutos() {
    const { data, error } = await supabase
      .from('cadProdutos')
      .select('*')
      .order('id', { ascending: true });

    if (error) {
      Alert.alert('Erro ao carregar', error.message);
    } else {
      setProdutos(data);
    }
  }

  useEffect(() => {
    carregarProdutos();
  }, []);

  // 📌 Salvar ou atualizar produto
  async function salvarProduto() {
    if (!nome || !descricao || !imagem || !preco) {
      Alert.alert('Preencha todos os campos');
      return;
    }

    const dados = {
      nome,
      descricao,
      imagem,
      ativo,
      valorUnit: parseFloat(preco),
    };

    let response;

    // Atualizar
    if (editandoId) {
      response = await supabase
        .from('cadProdutos')
        .update(dados)
        .eq('id', editandoId);
    }
    // Criar novo
    else {
      response = await supabase.from('cadProdutos').insert([dados]);
    }

    if (response.error) {
      Alert.alert('Erro', response.error.message);
    } else {
      limparFormulario();
      carregarProdutos();
    }
  }

  // 📌 Preenche formulário para edição
  function editar(produto) {
    setEditandoId(produto.id);
    setNome(produto.nome);
    setDescricao(produto.descricao);
    setImagem(produto.imagem);
    setPreco(String(produto.valorUnit));
    setAtivo(produto.ativo);
  }

  // 📌 Excluir produto
  async function excluir(id) {
    const { error } = await supabase.from('cadProdutos').delete().eq('id', id);

    if (error) {
      Alert.alert('Erro ao excluir', error.message);
    } else {
      carregarProdutos();
    }
  }

  // 📌 Resetar o formulário
  function limparFormulario() {
    setNome('');
    setDescricao('');
    setImagem('');
    setPreco('');
    setAtivo(true);
    setEditandoId(null);
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <Texto style={styles.titulo}>Formulário de Produtos</Texto>

      <TextInput
        placeholder="Nome"
        style={styles.input}
        value={nome}
        onChangeText={setNome}
      />

      <TextInput
        placeholder="Descrição"
        style={styles.input}
        value={descricao}
        onChangeText={setDescricao}
      />

      <Texto style={styles.label}>Produto ativo?</Texto>
      <Picker
        selectedValue={ativo}
        style={styles.picker}
        onValueChange={(value) => setAtivo(value)}
      >
        <Picker.Item label="Sim" value={true} />
        <Picker.Item label="Não" value={false} />
      </Picker>

      <TextInput
        placeholder="URL da imagem"
        style={styles.input}
        value={imagem}
        onChangeText={setImagem}
      />

      <TextInput
        placeholder="Preço"
        style={styles.input}
        keyboardType="numeric"
        value={preco}
        onChangeText={setPreco}
      />

      <TouchableOpacity style={styles.botao} onPress={salvarProduto}>
        <Texto style={styles.textoBotao}>
          {editandoId ? 'Atualizar' : 'Salvar'}
        </Texto>
      </TouchableOpacity>

      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>

            {/* FOTO DO PRODUTO */}
            <Image
              source={{ uri: item.imagem }}   // A URL já vem do Supabase
              style={styles.imagemProduto}
              resizeMode="cover"
            />
            <Texto style={styles.nome}>
              {item.ativo ? 'ATIVO' : 'INATIVO'}
            </Texto>
            <Texto style={styles.nome}>{item.nome}</Texto>
            <Texto style={styles.categoria}>{item.descricao}</Texto>
            <Texto style={styles.preco}>R$ {item.valorUnit.toFixed(2)}</Texto>

            <View style={styles.acoes}>
              <TouchableOpacity onPress={() => editar(item)}>
                <Texto style={styles.link}>Editar</Texto>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => excluir(item.id)}>
                <Texto style={styles.linkExcluir}>Excluir</Texto>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}
