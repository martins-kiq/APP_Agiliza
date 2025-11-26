import { StyleSheet } from "react-native";

const estilosProdutos = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f7f7f7",
  },

  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
    marginBottom: 20,
  },

  label: {
    fontSize: 16,
    fontWeight: "500",
    color: "#555",
    marginTop: 10,
  },

  input: {
    backgroundColor: "#fff",
    padding: 12,
    marginTop: 10,
    borderRadius: 10,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#ddd",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
    elevation: 2,
  },

  picker: {
    backgroundColor: "#fff",
    borderRadius: 10,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    elevation: 2,
  },

  botao: {
    backgroundColor: "#4CAF50",
    padding: 14,
    marginTop: 10,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 4,
    elevation: 3,
  },

  textoBotao: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFF",
  },

  // ✅ ESTILOS DA IMAGEM ADICIONADOS AQUI
  containerImagem: {
    alignItems: "center",
    marginBottom: 12,
  },

  imagemProduto: {
    width: 120,
    height: 120,
    borderRadius: 10,
    backgroundColor: "#f0f0f0",
  },

  placeholderImagem: {
    width: 120,
    height: 120,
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

  item: {
    backgroundColor: "#fff",
    padding: 15,
    marginTop: 15,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 3,
  },

  nome: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 4,
  },

  categoria: {
    fontSize: 14,
    color: "#777",
  },

  preco: {
    marginTop: 6,
    fontSize: 16,
    fontWeight: "bold",
    color: "#2E7D32",
  },

  acoes: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
  },

  link: {
    color: "#0277BD",
    fontSize: 16,
    fontWeight: "bold",
  },

  linkExcluir: {
    color: "#D32F2F",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default estilosProdutos;