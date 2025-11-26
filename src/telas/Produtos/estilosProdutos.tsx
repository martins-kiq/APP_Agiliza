import { StyleSheet, Dimensions } from "react-native";

const { width, height } = Dimensions.get('window');
const cardWidth = (width - 60) / 2;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f7f7f7",
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 5,
  },
  subtitulo: {
    fontSize: 16,
    color: "#666",
  },
  botaoCarrinho: {
    backgroundColor: "#146811e7",
    padding: 12,
    borderRadius: 50,
    position: 'relative',
  },
  textoBotaoCarrinho: {
    fontSize: 20,
  },
  contadorCarrinho: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: '#FF5722',
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoContadorCarrinho: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  
  // BARRA DE PESQUISA
  containerPesquisa: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    position: 'relative',
  },
  inputPesquisa: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#ddd",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
    elevation: 2,
    paddingRight: 40,
  },
  botaoLimpar: {
    position: 'absolute',
    right: 10,
    backgroundColor: '#ccc',
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoLimpar: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },
  
  // CONTADOR
  containerContador: {
    marginBottom: 15,
  },
  textoContador: {
    fontSize: 14,
    color: "#666",
    textAlign: 'center',
  },
  
  // LOADING
  containerCarregando: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  textoCarregando: {
    marginTop: 10,
    fontSize: 16,
    color: "#666",
  },
  
  // GRID DE PRODUTOS
  gridContainer: {
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  card: {
    width: cardWidth,
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 3,
    marginBottom: 15,
  },
  containerImagem: {
    alignItems: "center",
    marginBottom: 10,
  },
  imagemProduto: {
    width: cardWidth - 30,
    height: cardWidth - 30,
    borderRadius: 10,
    backgroundColor: "#f0f0f0",
  },
  placeholderImagem: {
    width: cardWidth - 30,
    height: cardWidth - 30,
    borderRadius: 10,
    backgroundColor: "#e0e0e0",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
  },
  textoPlaceholder: {
    color: "#666",
    fontSize: 12,
  },
  infoContainer: {
    flex: 1,
  },
  nome: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 5,
    height: 40,
  },
  preco: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2E7D32",
    marginBottom: 10,
  },
  botoesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  botaoDescricao: {
    backgroundColor: "#2196F3",
    padding: 8,
    borderRadius: 6,
    flex: 1,
    marginRight: 5,
    alignItems: "center",
  },
  textoBotaoDescricao: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 12,
  },
  textoBotaoAdicionar: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 12,
  },
  
  // LISTA VAZIA
  listaVazia: {
    alignItems: "center",
    padding: 40,
  },
  textoListaVazia: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginBottom: 15,
  },
  botaoLimparPesquisa: {
    backgroundColor: "#4CAF50",
    padding: 12,
    borderRadius: 8,
  },
  textoBotaoLimpar: {
    color: "#FFF",
    fontWeight: "bold",
  },
  
  // MODAL DO CARRINHO
  modalOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  modalContent: {
    backgroundColor: '#FFF',
    borderRadius: 15,
    padding: 20,
    width: '90%',
    maxHeight: '80%',
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 10,
    elevation: 5,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
    paddingBottom: 10,
  },
  modalTitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  botaoFecharModal: {
    backgroundColor: '#FF5722',
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoBotaoFechar: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  carrinhoVazio: {
    alignItems: 'center',
    padding: 40,
  },
  textoCarrinhoVazio: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },
  botaoContinuarComprando: {
    backgroundColor: '#4CAF50',
    padding: 12,
    borderRadius: 8,
  },
  textoContinuarComprando: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  listaCarrinho: {
    maxHeight: height * 0.5,
  },
  itemCarrinho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  infoItemCarrinho: {
    flex: 1,
  },
  nomeItemCarrinho: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  precoItemCarrinho: {
    fontSize: 12,
    color: '#666',
  },
  controlesQuantidade: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 10,
  },
  botaoQuantidade: {
    backgroundColor: '#E0E0E0',
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoBotaoQuantidade: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  textoQuantidade: {
    marginHorizontal: 10,
    fontWeight: 'bold',
    fontSize: 16,
  },
  botaoRemover: {
    marginLeft: 10,
  },
  textoBotaoRemover: {
    fontSize: 16,
  },
  subtotalItem: {
    fontWeight: 'bold',
    color: '#2E7D32',
    fontSize: 14,
  },
  resumoCarrinho: {
    marginTop: 20,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#EEE',
  },
  linhaTotal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  textoTotal: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  valorTotal: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  botoesCarrinho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  botaoLimparCarrinho: {
    backgroundColor: '#FF5722',
    padding: 12,
    borderRadius: 8,
    flex: 1,
    marginRight: 10,
    alignItems: 'center',
  },
  textoBotaoLimparCarrinho: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  botaoFinalizar: {
    backgroundColor: '#4CAF50',
    padding: 12,
    borderRadius: 8,
    flex: 2,
    alignItems: 'center',
  },
  textoBotaoFinalizar: {
    color: '#FFF',
    fontWeight: 'bold',
  },
});

export default styles;