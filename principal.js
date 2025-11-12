import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, ActivityIndicator, StyleSheet, Image} from "react-native";

const API_KEY = "f2ac5affe2dbcfac2a908af27864e972";
const MOVIE_ID = 335984;

export default function Principal({ navigation }) {
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${MOVIE_ID}?api_key=${API_KEY}&language=es-ES`)
        .then((res) => res.json())
        .then((data) => {
        setMovie(data);
        setLoading(false);
        })
        .catch((error) => console.error(error));
    }, []);

    if (loading) {
    return <ActivityIndicator style={{ flex: 1 }} size="large" color="#000" />;
    }

    return (
    <View style={styles.container}>
        <TouchableOpacity onPress={() => navigation.navigate("Detalle", { movie })}>
        <Text style={styles.title}>{movie.title}</Text>
        {movie.poster_path && (
        <Image
            source={{ uri: `https://image.tmdb.org/t/p/w500${movie.poster_path}` }}
            style={styles.poster}
        />
        )}
        <Text style={styles.overview}>{movie.overview}</Text>
        </TouchableOpacity>
    </View>
    );
}

const styles = StyleSheet.create({
    container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#0d1117",
    alignItems: "center",
    justifyContent: "center",
    },
    title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#fff",
    textAlign: "center",
    },
    poster: {
    marginTop: 30,
    width: 300,
    height: 450,
    borderRadius: 10,
    alignSelf: 'center',
    marginBottom: 20,
    },
    overview: {
    fontSize: 16,
    marginBottom: 20,
    color: "#fff",
    },
});
