import { View, Text, ScrollView, Image, Keyboard } from 'react-native'
import React, {useState, useEffect} from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

import TripDetailsView from '../../components/TripDetailsView'
import SearchInput from '../../components/SearchInput'
import vessels from '../../database/vessels.json'

import { images } from '../../constants'
import Loader from '../../components/Loader'
import SmallButton from '../../components/SmallButton'
// import { NmeaTransport } from '@gnss/nmea'


const TripDeails = () => {
  

  // how to encode NMEA data 
  //https://github.com/Node-NTRIP/nmea
  //npm install -S @gnss/nmea

  //decoder 
  //let buffer: string = ...; // String containing NMEA sentence
  //let message: NmeaMessage = NmeaTransport.decode(buffer);
    
  // encoder
  // let message = ...; // Message to be encoded
  //let buffer: string = NmeaTransport.encode(message);

    const [vesselData,setVesselData] = useState([]);
    const [loadingstate, setLoadingstate] = useState(false);
    const [query, setQuery] = useState("");
    const [error, setError] = useState()
    const [portButton, setPortButton] = useState(false)
    const [vesselButton, setVesselButton] = useState(true)
    const [portData, setPortData] = useState([])
    const [apiData, setApiData] = useState([])

    const handleVesselbuttonPress = ()=>{
      if(vesselButton === false){
        setVesselButton(true)
        setPortButton(false)
        setQuery("")
        setPortData([])
      }
      console.log('port:',portButton,'vessel:',vesselButton)
    }
    const handlePortbuttonPress = ()=>{
      if(portButton === false){
        setPortButton(true)
        setVesselButton(false)
        setQuery("")
        setVesselData([])
      }
      console.log('port:',portButton,'vessel:',vesselButton)
    }
    // const handlePress = ()=>{
    //   if(portButton && !vesselButton){
    //   setPortButton(false)
    //     setVesselButton(true)
    //   } else {
    //     setPortButton(true)
    //     setVesselButton(false)
    //   }
    //   console.log('port:',portButton,'vessel:',vesselButton)
    // }

    
    //get vessel data locally
    const getVesselData = (text)=>{
      const res = vessels["data"];
      // setVesselData(res)
      setVesselData(res["vessels"].filter((item)=>item.imo ===text));
      // setPortData(res["ports"].filter(port=>port.port_name ===text))
       console.log('vessel serch:',res)
       return
    }

    // get port data locally

    const getPortdata = (text)=>{
      const res = vessels["data"];
      // setVesselData(res)
      // setVesselData(res["vessels"].filter((item)=>item.mmsi ===text));
      setPortData(res["ports"].filter(port=>port.port_name ===text))
      //  console.log(res)
       return
    }
    // handle error message
    const handleError = (errorMessage)=>{
      setError( errorMessage)
    }
    const validate = async ()=>{
      
      let valid = true;
      if(!query) {
        Keyboard.dismiss()
        handleError('input vessel name, imo/mmsi')
        valid = false
      }

      if(valid){
        setLoadingstate(true)
        if(vesselButton === true){
          // NMEA.encode()
          setTimeout(() => {
            setLoadingstate(false)
            //  getVesselData(query)
             apiFetch(query)
            // console.log('vessel items',vesselData)
          }, 3000);
        } else {
          if(portButton){
            setTimeout(() => {
              setLoadingstate(false)
              // getPortdata(query)
              fetchApiPort(query)
              console.log('vessel items',vesselData)
            }, 3000);
          }
        }
      }
    }

    
    // Make API calls to retrieve vessel data 
  // const getQueryResult = async(imo) => {
  //   const response =  await fetch(`datalastic endpoint${imo}`)
  //   const data = await response.json()
  //   console.log(data)
  // }
// fetch from server

const apiFetch = async (text)=>{
  try {
    const res = await fetch(`http://192.168.0.121:3000/data?id=${text}`)
    const dt = await res.json()
     setApiData(dt)
    console.log('Success:', dt);
  } catch (error) {
    console.error('Error:', error);
  }
}

const fetchApiPort = async (text)=>{
  try {
    const res = await fetch(`http://192.168.0.121:3000/ports?port_name=${text}`)
    const dt = await res.json()
     setPortData(dt)
    console.log('Success:', dt);
  } catch (error) {
    console.error('Error:', error);
  }
}
  useEffect(() => {
    async function getVessel(){
     
        // await getQueryResult(query)
        // const data =  validate()
        // console.log('vessel data',data)
    }
    
    getVessel()
  }, [])
  return (
    <SafeAreaView className='bg-primary h-full '>
        <Loader 
          isLoading={loadingstate}
        />
        <ScrollView>
            <View className='w-full'>
              <View >
                  {/* <Text className='text-secondary font-pbold text-center  text-2xl'>Your Trip Details</Text> */}
              </View>
              <View className='flex flex-col justify-center items-center mx-4'>
                <SearchInput
                  value={query}
                  placeholder={vesselButton === true ? 'vessel/imo/mmsi' : 'port name'}
                  handleChangeText={text => setQuery(text)}
                  otherStyles='p-4 w-full'
                  handlePress={validate}
                  error={error}
                  onFocus={()=>{
                  handleError(null)
                  }}
                  />
                <View className='flex flex-row justify-between items-center'>
                  <SmallButton 
                    title='vessel'
                    activeFilter={vesselButton}
                    containerStyles={`${vesselButton && 'bg-primary border border-secondary-100'}`}
                    handlePress={handleVesselbuttonPress}
                    textStyles={`${vesselButton && 'text-white'}`}
                  
                  />
                  <SmallButton 
                    title='port'
                    activeFilter={portButton}
                    containerStyles={`${portButton && 'bg-primary border border-secondary-100'}`}
                    handlePress={handlePortbuttonPress}
                    textStyles={`${portButton && 'text-white'}`}
                  
                  />
                </View>
                
              </View>
              { 
              // vesselData.length > 0 ?(
              //   vesselData.map((data)=>(

                apiData.length > 0 ?(
                apiData.map((data)=>(

              <View key={data.name} className={`${vesselButton !== true ? 'hidden': 'block'}`}>
                <View className='flex-1 justify-center items-center my-4'>
                  <Image
                  source={require("../../assets/images/tanker-ship.jpg")}
                    className='h-[150px] w-[300px] py-3'
                    resizeMode='contain'
                  />
                </View>
              <TripDetailsView 
              title='ID'
              description={JSON.stringify(data.uuid)}
              

              />
              <TripDetailsView 
              title='Name'
              description={data.name}
             

              />
              <TripDetailsView 
              title='MMSI'
              description={data.mmsi}
             

              />
              <TripDetailsView 
              title='IMO'
              description={data.imo}
              

              />
              <TripDetailsView 
              title='IDCountry ISO'
              description={data.country_iso}
              

              />
              <TripDetailsView 
              title='Type ISO'
              description={data.type}
             

              />
              <TripDetailsView 
              title='Type Specific'
              description={data.type_specific}
              

              />
              <TripDetailsView 
              title='Latitude'
              description={data.lat}
              

              />
              <TripDetailsView 
              title='Longitude'
              description={data.lon}
              

              />
              <TripDetailsView 
              title='Speed'
              description={data.speed}
              

              />
              <TripDetailsView 
              title='Course'
              description={data.course}
              

              />
              <TripDetailsView 
              title='Nav. Status'
              description={data.navigational_status}
              

              />
              <TripDetailsView 
              title='Heading'
              description={data.heading}
              

              />
              <TripDetailsView 
              title='Last Position Epoch'
              description={data.last_position_epoch}
              

              />
              <TripDetailsView 
              title='Last Position UTC'
              description={data.last_position_UTC}

              />
              </View>
              
            ))) : portData.length > 0 ?(
              
                    portData.map((data)=>(

                  <View key={data.uuid} >
                    <View className='flex-1 justify-center items-center'>
                      <Image
                        source={require("../../assets/images/onne-seaport.jpg")}
                        className='h-[150px] w-[250px]'
                        resizeMode='contain'
                      />
                    </View>
                  <TripDetailsView 
                  title='ID'
                  description={JSON.stringify(data.uuid)}
                  

                  />
                  <TripDetailsView 
                  title='Port name'
                  description={data.port_name}
                

                  />
                  <TripDetailsView 
                  title='Country name'
                  description={data.country_name}
                

                  />
                  <TripDetailsView 
                  title='Country ISO'
                  description={data.country_iso}
                  />
                  <TripDetailsView 
                  title='UNLOCODE'
                  description={data.unlocode}
                  />
                  <TripDetailsView 
                  title='Port type'
                  description={data.port_type}
                  

                  />
                  <TripDetailsView 
                  title='Latitude'
                  description={data.lat}
                  

                  />
                  <TripDetailsView 
                  title='Longitude'
                  description={data.lon}
                  

                  />
                  <TripDetailsView 
                  title='Area lvl1'
                  description={data.area_lvl1}
                  

                  />
                  <TripDetailsView 
                  title='Area lvl2'
                  description={data.area_lvl2}
                  

                  />
                  </View>
                ))): 
                  (<View>
                    <Text className='text-secondary text-2xl font-psemibold text-center mt-20'>No search Results!</Text>
                  </View>)
            }
            </View>
        </ScrollView>
    </SafeAreaView>
  )
}

export default TripDeails