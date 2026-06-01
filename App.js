import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

import { Picker } from "@react-native-picker/picker";
import axios from "axios";

export default function App() {
  const [usuario, setUsuario] = useState("");
  const [titulo, setTitulo] = useState("");
  const [mensagem, setMensagem] = useState("");

  const usuarios = [
    {
      nome: "Juliana",
      token: "",
    },
    {
      nome: "Sérgio",
      token: "",
    },
    {
      nome: "Danilo",
      token: "",
    },
    {
      nome: "Nilson",
      token: "",
    },
  ];

  async function enviarNotificacao() {
    if (!usuario || !titulo || !mensagem) {
      Alert.alert(
        "Atenção",
        "Preencha todos os campos."
      );
      return;
    }

    const selecionado = usuarios.find(
      (u) => u.nome === usuario
    );

    try {
      await axios.post(
        "https://exp.host/--/api/v2/push/send",
        {
          to: selecionado.token,
          title: titulo,
          body: mensagem,
        },
        {
          headers: {
            Accept: "application/json",
            "Accept-Encoding":
              "gzip, deflate",
            "Content-Type":
              "application/json",
          },
        }
      );

      Alert.alert(
        "Sucesso",
        "Notificação enviada!"
      );

      setTitulo("");
      setMensagem("");
    } catch (error) {
      console.log(error);
      Alert.alert(
        "Erro",
        "Falha ao enviar notificação."
      );
    }
  }

  return (
  <KeyboardAvoidingView
    style={{ flex: 1 }}
    style={styles.container}
    behavior={Platform.OS === "android" ? "padding" : "height"}
  >
      <Text style={styles.titulo}>
        Enviar Notificação
      </Text>

      <Picker
        selectedValue={usuario}
        onValueChange={(itemValue) =>
          setUsuario(itemValue)
        }
        style={styles.input}
      >
        <Picker.Item
          label="Selecione uma pessoa"
          value=""
        />

        {usuarios.map((u) => (
          <Picker.Item
            key={u.nome}
            label={u.nome}
            value={u.nome}
          />
        ))}
      </Picker>

      <TextInput
        placeholder="Título"
        value={titulo}
        onChangeText={setTitulo}
        style={styles.input}
      />

      <TextInput
        placeholder="Mensagem"
        value={mensagem}
        onChangeText={setMensagem}
        style={[styles.input, styles.mensagem]}
        multiline
      />

      <Button
        title="Enviar Notificação"
        onPress={enviarNotificacao}
      />
  </KeyboardAvoidingView>
);
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    justifyContent: "center",
  },

  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    marginBottom: 15,
    padding: 10,
  },

  mensagem: {
    minHeight: 120,
    textAlignVertical: "top",
  },
});