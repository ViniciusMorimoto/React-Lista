import React, { useState } from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Modal, Image, Dimensions, Alert } from "react-native";

const { width, height } = Dimensions.get('window');

function Lista() {
  const [modalVisible, setModalVisible] = useState(false);
  const [produtoAtual, setProdutoAtual] = useState(null);

  const Produtos = [
    { id: 1, nome: "Fogão", fabricante: "Electrolux", preco: "899,00", desc: "Fogão 4 bocas Electrolux, possui forno com capacidade de 70 litros", image: require("../img/fogao.webp") },
    { id: 2, nome: "Geladeira", fabricante: "Samsung", preco: "9990,00", desc: "Geladeira 585L com Soundbar e sistema de entretenimento", image: require("../img/geladeira.webp") },
    { id: 3, nome: "Ar-condicionado", fabricante: "LG", preco: "4790,00", desc: "Ar-condicionado  com IA, conectividade e tecnologia de lâmpadas UV", image: require("../img/ar.jpg") },
    { id: 4, nome: "Robô Aspirador", fabricante: "Xiaomi", preco: "2299,90", desc: "Aspirador com alto poder de sucção, autonomia de bateria de 110 minutos e reservatório de água", image: require("../img/aspirador.webp") },
    { id: 5, nome: "Televisão 8K", fabricante: "Samsung", preco: "7990,90", desc: "Smart TV Neo QLED 8K 85\" polegadas com painel de Mini LED 120hz", image: require("../img/tv.webp") },
    { id: 6, nome: "Notebook", fabricante: "Asus", preco: "8990,90", desc: "Notebook com tela 16\" polegadas 2.5K OLED 240hz, Intel Core Ultra 9 e Placa de vídeo RTX", image: require("../img/notebook.png") },
  ];

  const abrirDescricao = (produto) => {
    setProdutoAtual(produto);
    setModalVisible(true);
  };

  const comprar = () => {
    Alert.alert("Sucesso", "Produto comprado com sucesso!");
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.item} onPress={() => abrirDescricao(item)}>
      <Image source={item.image} style={styles.imgItem} resizeMode="contain" />
      <View style={styles.details}>
        <Text style={styles.nomeItem}>{item.nome}</Text>
        <Text style={styles.fabricante}>Fabricante: {item.fabricante}</Text>
        <Text style={styles.precoItem}>R$ {item.preco}</Text>
        <Text style={styles.desc} numberOfLines={2}>
          {item.desc}
        </Text>

        <TouchableOpacity onPress={comprar} style={styles.botaoComprar}>
          <Text style={styles.botaoComprarText}>Comprar</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lista de Produtos</Text>

      <FlatList
        data={Produtos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}

      />

      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalBox}>
            {produtoAtual && (
              <>
                <Image source={produtoAtual.image} style={styles.modalImg} resizeMode="contain" />
                <Text style={styles.modalTitulo}>{produtoAtual.nome}</Text>
                <Text style={styles.modalText}>{produtoAtual.desc}</Text>
              </>
            )}
            <TouchableOpacity
              onPress={() => setModalVisible(false)}
              style={styles.botaoFechar}
            >
              <Text style={styles.botaoFecharText}>Fechar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: height * 0.05,
    backgroundColor: "#cecece",
    paddingHorizontal: width * 0.05,
    paddingBottom: height * 0.05,
    width: width * 0.9,
    borderRadius: 15,
    alignSelf: 'center'
  },
  title: {
    backgroundColor: "#2e86de",
    paddingVertical: 14,
    marginVertical: 12,
    fontSize: 20,
    textAlign: "center",
    fontWeight: "bold",
    color: "#fff",
    borderRadius: 12,

  },
  listContainer: {
    paddingBottom: 20,
    margin: width * 0.01,

  },
  item: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    width: width * 0.7,
    height: height * 0.2,
    marginBottom: 12,
    flexDirection: "row",
    alignSelf: "center",
    elevation: 3,
  },
  imgItem: {
    width: width * 0.15,
    height: height * 0.15,
    borderRadius: 8,
    backgroundColor: "#e6e6e6",
    marginRight: 12,
  },
  details: {
    flex: 1,
  },
  nomeItem: {
    fontSize: 16,
    fontWeight: "700",
    color: "#333",
    marginBottom: 2,
  },
  fabricante: {
    fontSize: 13,
    color: "#666",
    marginBottom: 2,
  },
  precoItem: {
    fontSize: 15,
    fontWeight: "700",
    color: "#27ae60",
    marginBottom: 4,
  },
  desc: {
    fontSize: 12,
    color: "#555",
    marginBottom: 6,
  },
  botaoComprar: {
    backgroundColor: "#27ae60",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
    alignItems: "center",
    alignSelf: "flex-start",
  },
  botaoComprarText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 13,
  },
  modalBackground: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.55)",
    paddingHorizontal: 20,
  },
  modalBox: {
    width: "90%",
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    elevation: 10,
  },
  modalImg: {
    width: "100%",
    height: height * 0.35,
    borderRadius: 12,
    marginBottom: 15,
  },
  modalTitulo: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#333",
  },
  modalText: {
    fontSize: 14,
    textAlign: "center",
    marginBottom: 20,
    color: "#555",
  },
  botaoFechar: {
    backgroundColor: "#c0392b",
    paddingVertical: 8,
    paddingHorizontal: 30,
    borderRadius: 12,
  },
  botaoFecharText: {
    color: "#fff",
    fontWeight: "bold",
  },
});

export default Lista;
