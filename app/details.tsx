import { LinearGradient } from 'expo-linear-gradient';
import { Stack, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";



interface Pokemon {
  name: string;
  url: string;
  image: string;
  types: PokemonType[];
}
interface PokemonType{
  type: { 
    name: string;
    url: string;
  }
}


export default function Details() {

  const params = useLocalSearchParams();

  const [pokemon, setPokemon]=useState<Pokemon>();



  useEffect(() => {
    fetchPokemonByName(params.name as string)
  }, []);

  async function fetchPokemonByName(name: string) 
  {

try {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
    const data = await response.json();
    setPokemon(data);

  }catch (error) {
    console.error("Error fetching pokemon:", error);
    throw error;
  }
}


  return (
    <>
    <Stack.Screen
      options={{
        title: params.name as string,
      }}
    />
   <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Text style={styles.name}>{pokemon?.name}</Text>

      <View style={styles.typesRow}>
        {pokemon?.types?.length === 2 ? (
          // Si tiene dos tipos, mostrar una card con gradiente
          <LinearGradient
            colors={[
              getTypeColor(pokemon.types[0].type.name),
              getTypeColor(pokemon.types[1].type.name)
            ]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.typeCard, styles.dualTypeCard]}
          >
            <Text style={[styles.typeCardText, styles.dualTypeText]}>
              {pokemon.types[0].type.name}
            </Text>
            <Text style={[styles.typeCardText, styles.dualTypeText]}>
              {pokemon.types[1].type.name}
            </Text>
          </LinearGradient>
        ) : (
          // Si tiene un solo tipo, mostrar una card normal
          <View
            style={[
              styles.typeCard,
              { backgroundColor: getTypeColor(pokemon?.types?.[0]?.type?.name) }
            ]}
          >
            <Text style={styles.typeCardText}>
              {pokemon?.types?.[0]?.type?.name}
            </Text>
          </View>
        )}
      </View>

      <Image
        source={{ uri: (pokemon as any)?.sprites?.front_default }}
        style={{ width: 100, height: 100, alignSelf: 'center', marginTop: 12 }}
      />
   </ScrollView>
   </>
  );
}

const styles = StyleSheet.create({
  name: {
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 8,
  },
  typesRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  typeCard: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
    marginHorizontal: 6,
    minWidth: 120,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
  dualTypeCard: {
    minWidth: 160,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  typeCardText: {
    color: '#fff',
    textTransform: 'capitalize',
    fontWeight: '600',
  },
  dualTypeText: {
    marginHorizontal: 4,
  },
})

function getTypeColor(typeName: string | undefined): string {
  if (!typeName) return '#777';
  switch (typeName?.toLowerCase()) {
    case 'normal':
      return '#A8A77A';
    case 'fire':
      return '#EE8130';
    case 'water':
      return '#6390F0';
    case 'electric':
      return '#F7D02C';
    case 'grass':
      return '#7AC74C';
    case 'ice':
      return '#96D9D6';
    case 'fighting':
      return '#C22E28';
    case 'poison':
      return '#A33EA1';
    case 'ground':
      return '#E2BF65';
    case 'flying':
      return '#A98FF3';
    case 'psychic':
      return '#F95587';
    case 'bug':
      return '#A6B91A';
    case 'rock':
      return '#B6A136';
    case 'ghost':
      return '#735797';
    case 'dragon':
      return '#6F35FC';
    case 'dark':
      return '#705746';
    case 'steel':
      return '#B7B7CE';
    case 'fairy':
      return '#D685AD';
    default:
      return '#777';
  }
}