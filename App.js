import { useState } from 'react';
import { StyleSheet, Text, View, Image, Button, TextInput, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import Lista from './components/Lista';

const { width } = Dimensions.get('window');

export default function App() {
 return(
<ScrollView>
  <View style = {styles.container}>
    <Text style={styles.title}>Loja</Text>
    <Lista/>
  </View>
</ScrollView>
);
}
const styles = StyleSheet.create({
  container: {

    fontFamily: 'Arial',
    backgroundColor: '#dddddd',
    alignItems: 'center',
    justifyContent: 'center',
    margin: 20,
    padding: 70,
    borderRadius: 20,
    minWidth: width * 0.8,
    maxWidth: width * 0.95,
    alignSelf: 'center',
  },
  title: {
    fontSize: 24,
    color: '#333333',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10
  }
})