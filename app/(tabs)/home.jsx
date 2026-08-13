import React, {useState, useEffect} from 'react'
import { Alert, Image, Keyboard, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import MapView, {Callout, Marker} from 'react-native-maps';
import * as Location from 'expo-location'
import { SafeAreaView } from 'react-native-safe-area-context'

import AntDesign from '@expo/vector-icons/AntDesign';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import { FontAwesome } from '@expo/vector-icons';

import { icons, images } from '../../constants'
import CustomButton from '../../components/CustomButton';
import showAlert from '../../components/showAlert';
import SearchInput from '../../components/SearchInput';
import vessels from '../../database/vessels.json'
import CustomCallout from '../../components/CustomCallout';

const Home = () => {

  // google maps is not installed or disabled fix
  // https://github.com/react-native-maps/react-native-maps/issues/4403

  const [currentLocation, setCurrentLocation] = useState(null);
  const [initialRegion, setInitialRegion] = useState(null)
  const [query, setQuery] = useState("")
  const [error, setError] = useState()
  const [responseData, setResponseData ] = useState([])
const [apiData, setApiData] = useState([])
const [allVessels, setAllVessels] = useState([])

  // api func to fetch specific vessel
  const apiFetch = async (q)=>{
    try {
      const res = await fetch(`http://192.168.0.121:3000/data?imo=${q}`)
      const dt = await res.json()
      setApiData(dt)
      console.log('Success:', dt);
      return dt
    } catch (error) {
      console.error('Error:', error);
    }
  }

  // api func to fetch all vessel data
  const allApiResponse = async ()=>{
    const response = await fetch('http://192.168.0.121:3000/data')
    const result = await response.json()
    setAllVessels(result)
    if(result)console.log("all data:", result)
      console.log('nothing available')
    const one = result.map((item)=>Number(item.lat))
    console.log('api call:',typeof one, )
    return result
  }
  // const vesselsData = async (q)=>{
  //   const vesselDetails = vessels["data"]["vessels"];
  //   setResponseData(vesselDetails.filter((item)=>item.imo ===q))
  //   return
  //   // return responseData.filter((item)=>item.mmsi ===q)
  // }
  // const allVesselData = async ()=>{
  //   const vesselDetails = vessels["data"]["vessels"];
  //   setAllVessels(vesselDetails)
  //   return
  //   // return responseData.filter((item)=>item.mmsi ===q)
  // }
  const handleError = (errorMessage) =>{
    setError(prevState=>{prevState, errorMessage})
    return;
  }

  const validate = async()=>{
    if(!query){
      Keyboard.dismiss()
      handleError('enter vessel mmsi');
    }
  //  const data = await vesselsData(query);
   const api = await apiFetch(query)
   console.log('api data:', api)
   
    // return data
  // console.log(data.map((item)=>item.lat))
  }
  useEffect(() => {
    const getLocation = async () =>{
      let {status} = await Location.requestForegroundPermissionsAsync();
      if (status !=='granted') {
        // console.log('permission to use location denied')
        return
      }
      let location = await Location.getCurrentPositionAsync({});
      setCurrentLocation(location.coords)
      console.log('location')
      console.log('location2')
      console.log('location4')
      // console.log(location)
      setInitialRegion({
        latitude:location.latitude,
        longitude: location.longitude,
        latitudeDelta: 0.005,
        longitudeDelta: 0.005,
      })
    } 
  // apiFetch()
   
    getLocation()
    allApiResponse()
    // getApi()
  }, [])

  // useEffect(() => {
  //   async function getVessel (){
  //     const vessel = await validate()
  //     setQuery("")
  //     // console.log('second:',vessel)
  //   }
  //   getVessel()
    
  //   //vessel from local json file
  //   // allVesselData()
  // }, [])
  
  // console.log('location 333')
  // console.log('you',currentLocation)

  
  
  return (
    <SafeAreaView className=" h-full bg-primary">
      <View className="w-full justify-center items-center h-full">
        <View className ='flex flex-col justify-center items-center mx-4'>
        <SearchInput
          value={query}
          placeholder='vessel, imo/mmsi'
          handleChangeText={text => setQuery(text)}
          otherStyles=''
          handlePress={validate}
          error={error}
          onFocus={()=>{
            handleError(null)
        }}
        />
        </View>
          <MapView style={styles.map}
          // showsUserLocation={true}
          // initialRegion={initialRegion}
          showsCompass={true}
          loadingEnabled={true}
          zoomControlEnabled={true}
          >
            {currentLocation &&
              <Marker
                coordinate={currentLocation}
                title={'you'}
              // description={marker.description}
            >
              <FontAwesome name="map-marker" size={17} color="#B12A5B" />
            </Marker>
            }
            {
              allVessels && (
                allVessels.map(data=>(
                  
                  <Marker
                    key={data.name}
                    coordinate={{
                      latitude: parseInt(data.lat),
                      longitude: parseInt(data.lon)
                    }}
                    title={data.name}
                    description={data.type }
                  >
                    <FontAwesome6 name="sailboat" size={15} color="black" />
                    {/* <Callout
                      tooltip={true}
                    >
                      <View className='flex flex-col justify-center items-center p-4'>
                        <View className=''>
                          <Text className=' font-pregular mb-2'>Name: {data.name}</Text>
                          <Text className='text-white font-pregular mb-2'>Country iso: {data.iso}</Text>
                        </View>
                        <View className=''>
                          <Text className='text-white font-pregular mb-2'>IMO: {data.imo}</Text>
                          <Text className='text-white font-pregular mb-2'>MMSI: {data.mmsi}</Text>
                        </View>
                        <View className=''>
                          <Text className='text-white font-pregular mb-2'>Lat: {data.lat}</Text>
                          <Text className='text-white font-pregular mb-2'>Lon: {data.lon}</Text>
                        </View>
                        <View className=''>
                          <Text className='text-white font-pregular mb-2'>Type: {data.type}</Text>
                        </View>
                      </View>
                    </Callout> */}
                  </Marker>
              )))
            }

{apiData &&
            (apiData.map((item)=>(
              <Marker
              // pinColor='#000000'
                key={item.name}
                coordinate={{
                  latitude: parseInt(item.lat),
                  longitude: parseInt(item.lon)
                }}
                title={item.name}
            description={item.type}
          >
             <FontAwesome6 name="sailboat" size={15} color="red" />
            
          </Marker>
          
            )))
            // : <showAlert
            //   title='response message' 
            //   message='wrong vessel details'
            // />
            }
          </MapView>
       
      </View>
    </SafeAreaView>
  )
}

export default Home

const styles = StyleSheet.create({
  map: {
    width: '100%',
    height: '95%',
  },
})