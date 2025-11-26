// telas/Produtos/ListaProdutos.js
import React, { useState, useEffect } from 'react';
import { 
  View, 
  FlatList, 
  TouchableOpacity, 
  Image, 
  Alert, 
  TextInput,
  ActivityIndicator 
} from 'react-native';
import { supabase } from '../../../utils/supabase';

import Texto from '../../componentes/Texto';
import styles from './estilosProdutos';

export default function ListaProdutos() {
  const [produtos, setProdutos] = useState([]);
  const [produtosFiltrados, setProdutosFiltrados] = useState([]);
  const [pesquisa, setPesquisa] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [carrinho, setCarrinho] = useState([]);
  const [mostrarCarrinho, setMostrarCarrinho] = useState(false);

  // Carrega apenas produtos ATIVOS
  async function carregarProdutosAtivos() {
    setCarregando(true);
    const { data, error } = await supabase
      .from('cadProdutos')
      .select('*')
      .eq('ativo', true)
      .order('nome', { ascending: true });

    if (error) {
      Alert.alert('Erro ao carregar produtos', error.message);
    } else {
      setProdutos(data);
      setProdutosFiltrados(data);
    }
    setCarregando(false);
  }

  useEffect(() => {
    carregarProdutosAtivos();
  }, []);

  // Filtra produtos baseado na pesquisa
  useEffect(() => {
    if (pesquisa.trim() === '') {
      setProdutosFiltrados(produtos);
    } else {
      const filtrados = produtos.filter(produto =>
        produto.nome.toLowerCase().includes(pesquisa.toLowerCase()) ||
        produto.descricao.toLowerCase().includes(pesquisa.toLowerCase())
      );
      setProdutosFiltrados(filtrados);
    }
  }, [pesquisa, produtos]);

  // FUNÇÕES DO CARRINHO
  function adicionarAoCarrinho(produto) {
    setCarrinho(prevCarrinho => {
      const itemExistente = prevCarrinho.find(item => item.id === produto.id);
      
      if (itemExistente) {
        // Se já existe, aumenta a quantidade
        return prevCarrinho.map(item =>
          item.id === produto.id
            ? { ...item, quantidade: item.quantidade + 1 }
            : item
        );
      } else {
        // Se não existe, adiciona novo item
        return [...prevCarrinho, { ...produto, quantidade: 1 }];
      }
    });
    
    Alert.alert('✅ Sucesso!', `${produto.nome} adicionado ao carrinho`);
  }

  function removerDoCarrinho(id) {
    setCarrinho(prevCarrinho => 
      prevCarrinho.filter(item => item.id !== id)
    );
  }

  function alterarQuantidade(id, novaQuantidade) {
    if (novaQuantidade < 1) {
      removerDoCarrinho(id);
      return;
    }

    setCarrinho(prevCarrinho =>
      prevCarrinho.map(item =>
        item.id === id
          ? { ...item, quantidade: novaQuantidade }
          : item
      )
    );
  }

  function calcularTotal() {
    return carrinho.reduce((total, item) => {
      return total + (item.valorUnit * item.quantidade);
    }, 0);
  }

  function finalizarCompra() {
    if (carrinho.length === 0) {
      Alert.alert('Carrinho vazio', 'Adicione produtos ao carrinho antes de finalizar.');
      return;
    }

    Alert.alert(
      '🎉 Pedido Finalizado!',
      `Total: R$ ${calcularTotal().toFixed(2)}\n\nItens: ${carrinho.length}\n\nObrigado pela compra!`,
      [
        { 
          text: "OK", 
          onPress: () => {
            setCarrinho([]);
            setMostrarCarrinho(false);
          }
        }
      ]
    );
  }

  function limparCarrinho() {
    Alert.alert(
      "Limpar Carrinho",
      "Tem certeza que deseja remover todos os itens do carrinho?",
      [
        { text: "Cancelar", style: "cancel" },
        { 
          text: "Limpar", 
          style: "destructive",
          onPress: () => setCarrinho([])
        }
      ]
    );
  }

  // Função para mostrar descrição
  function mostrarDescricao(produto) {
    Alert.alert(
      produto.nome,
      produto.descricao,
      [
        { 
          text: "Adicionar ao Carrinho", 
          onPress: () => adicionarAoCarrinho(produto)
        },
        { 
          text: "Fechar", 
          style: "cancel" 
        }
      ]
    );
  }

  function limparPesquisa() {
    setPesquisa('');
  }

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <View>
          <Texto style={styles.titulo}>Nossos Produtos</Texto>
          <Texto style={styles.subtitulo}>Conheça nossa linha completa</Texto>
        </View>
        
        {/* BOTÃO DO CARRINHO */}
        <TouchableOpacity 
          style={styles.botaoCarrinho}
          onPress={() => setMostrarCarrinho(true)}
        >
          <Texto style={styles.textoBotaoCarrinho}>🛒</Texto>
          {carrinho.length > 0 && (
            <View style={styles.contadorCarrinho}>
              <Texto style={styles.textoContadorCarrinho}>
                {carrinho.reduce((total, item) => total + item.quantidade, 0)}
              </Texto>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* BARRA DE PESQUISA */}
      <View style={styles.containerPesquisa}>
        <TextInput
          style={styles.inputPesquisa}
          placeholder="🔍 Pesquisar produtos..."
          value={pesquisa}
          onChangeText={setPesquisa}
          clearButtonMode="while-editing"
        />
        {pesquisa.length > 0 && (
          <TouchableOpacity 
            style={styles.botaoLimpar} 
            onPress={limparPesquisa}
          >
            <Texto style={styles.textoLimpar}>X</Texto>
          </TouchableOpacity>
        )}
      </View>

      {/* CONTADOR DE RESULTADOS */}
      <View style={styles.containerContador}>
        <Texto style={styles.textoContador}>
          {pesquisa ? `Encontrados: ${produtosFiltrados.length} produto(s)` : `Total: ${produtos.length} produtos`}
        </Texto>
      </View>

      {carregando ? (
        <View style={styles.containerCarregando}>
          <ActivityIndicator size="large" color="#4CAF50" />
          <Texto style={styles.textoCarregando}>Carregando produtos...</Texto>
        </View>
      ) : (
        <FlatList
          data={produtosFiltrados}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          columnWrapperStyle={styles.gridContainer}
          renderItem={({ item }) => (
            <View style={styles.card}>
              {/* IMAGEM DO PRODUTO */}
              <View style={styles.containerImagem}>
                {item.imagem ? (
                  <Image
                    source={{ uri: item.imagem }}
                    style={styles.imagemProduto}
                    resizeMode="cover"
                  />
                ) : (
                  <View style={styles.placeholderImagem}>
                    <Texto style={styles.textoPlaceholder}>Imagem</Texto>
                  </View>
                )}
              </View>

              {/* INFORMAÇÕES DO PRODUTO */}
              <View style={styles.infoContainer}>
                <Texto style={styles.nome} numberOfLines={2}>
                  {item.nome}
                </Texto>
                
                <Texto style={styles.preco}>
                  R$ {item.valorUnit?.toFixed(2)}
                </Texto>

                {/* BOTÕES */}
                <View style={styles.botoesContainer}>
                  <TouchableOpacity 
                    style={styles.botaoDescricao}
                    onPress={() => mostrarDescricao(item)}
                  >
                    <Texto style={styles.textoBotaoDescricao}>
                      📝 Detalhes
                    </Texto>
                  </TouchableOpacity>

                  <TouchableOpacity 
                    style={styles.botaoAdicionar}
                    onPress={() => adicionarAoCarrinho(item)}
                  >
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          )}
          ListEmptyComponent={
            <View style={styles.listaVazia}>
              {pesquisa ? (
                <>
                  <Texto style={styles.textoListaVazia}>
                    Nenhum produto encontrado para "{pesquisa}"
                  </Texto>
                  <TouchableOpacity 
                    style={styles.botaoLimparPesquisa}
                    onPress={limparPesquisa}
                  >
                    <Texto style={styles.textoBotaoLimpar}>Limpar pesquisa</Texto>
                  </TouchableOpacity>
                </>
              ) : (
                <Texto style={styles.textoListaVazia}>
                  Nenhum produto disponível no momento.
                </Texto>
              )}
            </View>
          }
        />
      )}

      {/* MODAL DO CARRINHO */}
      {mostrarCarrinho && (
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Texto style={styles.modalTitulo}>Meu Carrinho</Texto>
              <TouchableOpacity 
                onPress={() => setMostrarCarrinho(false)}
                style={styles.botaoFecharModal}
              >
                <Texto style={styles.textoBotaoFechar}>X</Texto>
              </TouchableOpacity>
            </View>

            {carrinho.length === 0 ? (
              <View style={styles.carrinhoVazio}>
                <Texto style={styles.textoCarrinhoVazio}>Seu carrinho está vazio</Texto>
                <TouchableOpacity 
                  style={styles.botaoContinuarComprando}
                  onPress={() => setMostrarCarrinho(false)}
                >
                  <Texto style={styles.textoContinuarComprando}>Continuar Comprando</Texto>
                </TouchableOpacity>
              </View>
            ) : (
              <>
                <FlatList
                  data={carrinho}
                  keyExtractor={(item) => item.id.toString()}
                  style={styles.listaCarrinho}
                  renderItem={({ item }) => (
                    <View style={styles.itemCarrinho}>
                      <View style={styles.infoItemCarrinho}>
                        <Texto style={styles.nomeItemCarrinho} numberOfLines={1}>
                          {item.nome}
                        </Texto>
                        <Texto style={styles.precoItemCarrinho}>
                          R$ {item.valorUnit.toFixed(2)}
                        </Texto>
                      </View>
                      
                      <View style={styles.controlesQuantidade}>
                        <TouchableOpacity 
                          style={styles.botaoQuantidade}
                          onPress={() => alterarQuantidade(item.id, item.quantidade - 1)}
                        >
                          <Texto style={styles.textoBotaoQuantidade}>-</Texto>
                        </TouchableOpacity>
                        
                        <Texto style={styles.textoQuantidade}>{item.quantidade}</Texto>
                        
                        <TouchableOpacity 
                          style={styles.botaoQuantidade}
                          onPress={() => alterarQuantidade(item.id, item.quantidade + 1)}
                        >
                          <Texto style={styles.textoBotaoQuantidade}>+</Texto>
                        </TouchableOpacity>
                        
                        <TouchableOpacity 
                          style={styles.botaoRemover}
                          onPress={() => removerDoCarrinho(item.id)}
                        >
                          <Texto style={styles.textoBotaoRemover}>🗑️</Texto>
                        </TouchableOpacity>
                      </View>
                      
                      <Texto style={styles.subtotalItem}>
                        R$ {(item.valorUnit * item.quantidade).toFixed(2)}
                      </Texto>
                    </View>
                  )}
                />
                
                <View style={styles.resumoCarrinho}>
                  <View style={styles.linhaTotal}>
                    <Texto style={styles.textoTotal}>Total:</Texto>
                    <Texto style={styles.valorTotal}>R$ {calcularTotal().toFixed(2)}</Texto>
                  </View>
                  
                  <View style={styles.botoesCarrinho}>
                    <TouchableOpacity 
                      style={styles.botaoLimparCarrinho}
                      onPress={limparCarrinho}
                    >
                      <Texto style={styles.textoBotaoLimparCarrinho}>Limpar</Texto>
                    </TouchableOpacity>
                    
                    <TouchableOpacity 
                      style={styles.botaoFinalizar}
                      onPress={finalizarCompra}
                    >
                      <Texto style={styles.textoBotaoFinalizar}>Finalizar Compra</Texto>
                    </TouchableOpacity>
                  </View>
                </View>
              </>
            )}
          </View>
        </View>
      )}
    </View>
  );
}