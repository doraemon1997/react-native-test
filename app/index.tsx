import { LinearGradient } from 'expo-linear-gradient';
import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

interface Pokemon {
  id: number;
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

function getTypeColor(typeName: string | undefined): string {
  if (!typeName) return '#777';
  
  switch (typeName.toLowerCase()) {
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

export default function Index() {

  const [pokemons, setPokemons]=useState<Pokemon[]>([]);

  //console.log(JSON.stringify(pokemons[0],null,2 ));

  useEffect(() => {
    //fetch pokemons
    fetchPokemons();
  }, []);
  async function fetchPokemons() {
    try {
      const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151");
      const data = await response.json();

      //Fetch detail info for each pokemon
      const detailedPokemons = await Promise.all(
        data.results.map(async (pokemon: any) => {
          const res = await fetch(pokemon.url);
          const details = await res.json();
          return {
            id: details.id,
            name: pokemon.name,
            image: details.sprites.front_default,
            types: details.types,
          }
        })
      );

      setPokemons(detailedPokemons);
    } catch (error) {
      console.error("Error fetching pokemons:", error);
    }}

  return (
   <ScrollView
   contentContainerStyle={{ gap: 16, padding: 16 }}
   >
    {pokemons.map((pokemon) => (
      <Link key={pokemon.name} 
      href={{ pathname: '/details', params: { name: pokemon.name }   }}
      style={{
         padding: 20, 
         borderBottomWidth: 1, 
         borderBottomColor: '#ccc',
         backgroundColor: `${getTypeColor(pokemon.types[0].type.name)}22`,
         alignItems: 'center',
         borderRadius: 20,
      }}
      >
        <View style={{ alignItems: 'center' , flexDirection: 'row', gap: 16 }}>
          <View>
            <View style={{flexDirection: 'row', gap: 8}}>
        <Text style={styles.name}>{pokemon.id}</Text>
        <Text style={styles.name}>{pokemon.name}</Text>
            </View>
          <View style={styles.typesRow}>
            {pokemon.types.length === 2 ? (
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
              <View
                style={[
                  styles.typeCard,
                  { backgroundColor: getTypeColor(pokemon.types[0].type.name) }
                ]}
              >
                <Text style={styles.typeCardText}>
                  {pokemon.types[0].type.name}
                </Text>
              </View>
            )}
          </View>
          </View>
        <Image
         source={{ uri: pokemon.image }} 
         style={{ width: 100, height: 100 }} />
      </View>
      </Link>
    ))}
   </ScrollView>
  );
}

const styles = StyleSheet.create({
  name: { 
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    textTransform: 'capitalize',
    marginBottom: 12,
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
    minWidth: 100,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
  dualTypeCard: {
    minWidth: 140,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  typeCardText: {
    color: '#fff',
    textTransform: 'capitalize',
    fontWeight: '600',
    fontSize: 16,
  },
  dualTypeText: {
    marginHorizontal: 4,
  }
})
