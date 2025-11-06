import { useEffect, useState } from "react";
import { Image, ScrollView, Text, View } from "react-native";

interface Pokemon {
  name: string;
  url: string;
  image: string;
}

export default function Index() {

  const [pokemons, setPokemons]=useState<Pokemon[]>([]);

  useEffect(() => {
    //fetch pokemons
    fetchPokemons();
  }, []);
  async function fetchPokemons() {
    try {
      const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");
      const data = await response.json();

      //Fetch detail info for each pokemon
      const detailedPokemons = await Promise.all(
        data.results.map(async (pokemon: Pokemon) => {
          const res = await fetch(pokemon.url);
          const details = await res.json();
          return {
            name: pokemon.name,
            image: details.sprites.front_default,
          }
        })
      );

      setPokemons(detailedPokemons);
    } catch (error) {
      console.error("Error fetching pokemons:", error);
    }}

  return (
   <ScrollView>
    {pokemons.map((pokemon) => (
      <View key={pokemon.name} style={{ padding: 10, borderBottomWidth: 1, borderBottomColor: '#ccc' }}>
        <Text style={{ fontSize: 18 }}>{pokemon.name}</Text>
        <Image
         source={{ uri: pokemon.image }} 
         style={{ width: 100, height: 100 }} />
      </View>
    ))}
   </ScrollView>
  );
}
