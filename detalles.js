import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function Detalles({ route }) {
    const { movie } = route.params;

    return (
    <View style={styles.container}>
        <Text style={styles.title}>{movie.title}</Text>
        <Text style={styles.overview}>{movie.overview}</Text>
        <Text style={styles.detail}>Fecha de estreno: {movie.release_date}</Text>
        <Text style={styles.detail}>Duración: {movie.runtime} min</Text>
        <Text style={styles.detail}>País de origen: {movie.production_countries && movie.production_countries.length > 0 ? movie.production_countries[0].name : "Desconocido"}</Text>
        <Text style={styles.detail}>Idioma original: {movie.original_language.toUpperCase()}</Text>
    </View>
    );
}

const styles = StyleSheet.create({
    container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#0d1117",
    },
    title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#fff",
    },
    overview: {
    fontSize: 16,
    marginBottom: 20,
    color: "#fff",
    },
    detail: {
    fontSize: 16,
    marginTop: 8,
    color: "#fff",
    },
});
