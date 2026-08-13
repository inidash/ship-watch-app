import React, {useState, useEffect } from 'react'
import { ScrollView, StyleSheet, Text, View, FlatList, TouchableOpacity, TextInput, Image, Keyboard } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import SearchInput from "../../components/SearchInput"
import CustomButton from '../../components/CustomButton'
import { icons } from "../../constants";


const Search = () => {
  const [searchTerm, setSearchterm] = useState('')
  const [searchResult, setSearchResult] = useState([])
  const [errorMessage, setErrorMessage] = useState()
  

  const validate = ()=>{
    Keyboard.dismiss()
    if(!searchTerm) {
      handleError('input name, imo/mmsi')
    }
  }
  //handle error
  const handleError = (errorMessage)=> {
    setErrorMessage((prevState) => ({...prevState, errorMessage}))
  }

  const url = 'https://movie-database-alternative.p.rapidapi.com/?s=Avengers%20Endgame&r=json&page=1';
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '0af2a79909msh69b669e364a05f4p174d3bjsn35d741a3d2f2',
		'x-rapidapi-host': 'movie-database-alternative.p.rapidapi.com'
	}
};

// try {
// 	const response = await fetch(url, options);
// 	const result = await response.text();
// 	console.log(result);
// } catch (error) {
// 	console.error(error);
// }
  const XRapidapiKey = '0af2a79909msh69b669e364a05f4p174d3bjsn35d741a3d2f2';
  const getSearchResults = async () => {
    //  if(q === '') return [];
    const response = await fetch(url, options);
    //  console.log(response.json())
     const data = response.json()
     return data
    
  }
  
  useEffect(() => {
    async function fetchVessel () {
     const users = await getSearchResults(searchTerm)
     console.log(users)
    //  setSearchResult(users)
    //  console.log(users.address)

    }
    fetchVessel()
  }, [searchTerm])
  
  return (
    <SafeAreaView className='bg-primary-100 h-full'>
      <ScrollView>
        <View className ='my-4'>
          <Text className='text-center font-pbold text-secondary text-4xl'>Search</Text>
        </View>
        <View className ='flex flex-col justify-center items-center mx-4'>
          <Text className ='text-secondary-100 text-1xl font-pmedium mb-4'>Search for your vessels here</Text>
          <SearchInput 
            value={searchTerm}
            placeholder= 'search name imo/mmsi'
            handleChangeText={text => setSearchterm(text)}
            error=''
          />
          <View className='flex flex-row items-center justify-center font-plight'>
          </View>
            
        </View>
        <View>
          {searchTerm ? 
          
            <View>
              {searchResult.length === 0 ? 
              <Text className='text-secondary text-bold'>No result matches your search</Text>
              :
              (<FlatList 
                data={searchResult}
                keyExtractor={item}
                renderItem={({item}) => <Text>{item.address}</Text>}
              />)  
              }
            </View> : <Text className='text-secondary text-bold'>search Vessel</Text>
          }
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default Search

const styles = StyleSheet.create({})