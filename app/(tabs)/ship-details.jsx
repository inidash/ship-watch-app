import { View, Text, ScrollView, Keyboard } from 'react-native'
import dgram from 'react-native-udp';
import React, { useEffect, useState } from 'react'
import * as Location from 'expo-location'
import { SafeAreaView } from 'react-native-safe-area-context'
import RNPickerSelect from 'react-native-picker-select';

import AntDesign from '@expo/vector-icons/AntDesign';

import FormField from '../../components/FormField'
import { StatusBar } from 'expo-status-bar'
import CustomButton from '../../components/CustomButton';
import { router, useNavigation } from 'expo-router';
import ReactNativeModal from 'react-native-modal';
import Loader from '../../components/Loader';

const ShipDetails = () => {   
    // code for $GPRMC NMEA sentence
    // function jsonToNmea(json) {
    //     const {
    //       time, latitude, latitudeDirection, longitude, longitudeDirection, speed, course, date
    //     } = json;
        
    //     const nmeaSentence = `$GPRMC,${time},A,${latitude},${latitudeDirection},${longitude},${longitudeDirection},${speed},${course},${date},,,A*`;
        
    //     const checksum = calculateNmeaChecksum(nmeaSentence);
    //     console.log(nmeaSentence + checksum)
    //     return nmeaSentence + checksum;
    //   }
      
    //   function calculateNmeaChecksum(sentence) {
    //     let checksum = 0;
    //     // Calculate the checksum by XORing each byte in the sentence (excluding $ and * characters)
    //     for (let i = 1; i < sentence.length; i++) {
    //       if (sentence[i] === '*') break;
    //       checksum ^= sentence.charCodeAt(i);
    //     }
    //     return checksum.toString(16).toUpperCase();
    //   }
     
// const jsonToSend = {
//   time: "123456",
//   latitude: "4807.038",
//   latitudeDirection: "N",
//   longitude: "01131.000",
//   longitudeDirection: "E",
//   speed: "022.4",
//   course: "084.4",
//   date: "230394"
// };

// const nmeaSentence = jsonToNmea(jsonToSend);
// console.log("nmea data:", nmeaSentence)
// const socket = dgram.createSocket('udp4');

// // Send the NMEA sentence to the transceiver
// const serverAddress = '192.168.1.10'; // Example transceiver IP
// const port = 12345; // Example transceiver port

// socket.send(nmeaSentence, 0, nmeaSentence.length, port, serverAddress, (err) => {
//   if (err) throw err;
//   console.log('NMEA Sentence sent to transceiver.');
// });

// function jsonToNmea(json) {
//   // Same conversion function as defined earlier
// }

// function calculateNmeaChecksum(sentence) {
//   // Same checksum calculation as defined earlier
// }

      
    const [currentLocation, setCurrentLocation] = useState(null)

    // vessel data form state 
    const [name, setName] = useState("")
    const [mmsi, setMmsi] = useState("")
    const [imo, setImo] = useState("")
    const [draught, setDraught] = useState("")
    const [speed, setSpeed] = useState(null)
    const [course, setCourse] = useState(null)
    const [type, setType] = useState("")
    const [typeSpecific, setTypeSpecific] = useState("")
    const [eni, setEni] = useState(null)
    const [navStatus, setNavStatus] = useState("")
    const [destination, setdestination] = useState("")
    const [length, setLength] = useState("")
    const [width, setWidth] = useState("")
    const [lat, setLat] = useState(null)
    const [lon, setLon] = useState(null)
    const [eta, setEta] = useState(null)
    const [iso, setIso] = useState("")
    const [heading, setHeading] = useState(null)
    const [callSign, setCallSign] = useState(null)
    const [beam, setBeam] = useState(null)

    const [form, setForm] = useState({
        name: "",
        mmsi: "",
        imo: "",
        eni: "",
        country_iso: "",
        type: "",
        type_specific: "",
        lat: Number(null),
        lon: Number(null),
        speed: Number(null),
        course: Number(null),
        heading: Number(null),
        draught: "",
        navStatus: "",
        destination: "",
        length: Number(null),
        width: Number(null),
        beam: Number(null),
        callSign: Number(null)

    })
    const [status, setStatus] = useState('')
    const [shipType, setShipType] = useState('')
     const [errors, setErrors] = useState({})
     const [showErrors, setShowErrors] = useState(false)
     const [showModal, setShowModal] = useState(false)
     const [transmitted, setTransmitted] = useState({
        state: 'success'
     })
     const [loadingstate, setLoadingstate] = useState(false)

    // vessel data form validation
    const validateform = () => {
        Keyboard.dismiss()
        let valid = true
        if(!name) {
            handleError('input vessel name')  
            valid= false
        }
        if(!imo || imo.length < 7 ) {
            handleError('input vessel IMO')  
            valid= false
        }
        if(!mmsi || mmsi.length < 9 ) {
            handleError('input vessel mmsi')  
            valid= false
        }
        if(!country_iso) {
            handleError('input vessel Country ISO')  
            valid= false
        }if(!length) {
            handleError('input vessel length')  
            valid= false
        }
        if(!width) {
            handleError('input vessel width')  
            valid= false
        }
        if(!navStatus) {
            handleError('Select vessel navigational status')  
            valid= false
        }
        if(!type) {
            handleError('Select vessel type')  
            valid= false
        }
        if(!lat) {
            handleError('input vessel lat')
            valid= false
        }
        if(!lon) {
            handleError('input vessel lon')  
            valid= false
        }
        if(!speed) {
            handleError('input vessel speed')  
            valid= false
        }
        if(!course) {
            handleError('input vessel course')  
            valid= false
        }
        if(!heading) {
            handleError('input vessel heading')  
            valid= false
        }
        if(!typeSpecific) {
            handleError('input vessel type specific')  
            valid= false
        }
        
        if(!draught) {
            handleError('input vessel draught') 
            valid= false
        }
        if(!destination) {
            handleError('input vessel destination')
            valid= false
        }
        if(!eta) {
            handleError('input vessel ETA')
            valid= false
        }
        if(!beam) {
            handleError('input vessel beam')
            valid= false
        }
        if(!callSign) {
            handleError('input vessel  call sign')
            valid= false
        }

        if(valid) {
            setLoadingstate(true)
            setTimeout(() => {
                setLoadingstate(false)
                handleSubmit()
                setTransmitted(state='success')
                setShowModal(true)
            }, 3000);
        }

    }

    //     1. Formatting AIS Data into NMEA 0183
// The NMEA 0183 protocol is ASCII-based, and AIS messages are encoded in 6-bit ASCII. Here’s a step-by-step implementation:

// Steps for NMEA 0183:
// Convert AIS data (static and dynamic) into binary format.
// Encode the binary data into 6-bit ASCII characters.
// Construct the NMEA 0183 sentence.
// Calculate the checksum.


// encode vessel static data

function encodeVesselName(name) {
    const encodedName = name.split('').map(char => {
      const sixBit = (char.charCodeAt(0) - 32).toString(2).padStart(6, '0');
      return sixBit;
    }).join('');
    
    return encodedName.padEnd(120, '0');  // Pad to 120 bits
  }
  
  function encodeCallSign(callSign) {
    const encodedCallSign = callSign.split('').map(char => {
      const sixBit = (char.charCodeAt(0) - 32).toString(2).padStart(6, '0');
      return sixBit;
    }).join('');
    
    return encodedCallSign.padEnd(42, '0'); // Pad to 42 bits
  }
  
  function encodeDimensions(lengthToBow, lengthToStern, beam) {
    const lengthToBowBinary = lengthToBow.toString(2).padStart(9, '0');
    const lengthToSternBinary = lengthToStern.toString(2).padStart(9, '0');
    const beamBinary = beam.toString(2).padStart(6, '0');
    
    return lengthToBowBinary + lengthToSternBinary + beamBinary;
  }

  function encodeMMSI(mmsi) {
    return mmsi.toString(2).padStart(30, '0'); // 30 bits for MMSI
  }
  
  function encodeIMONumber(imoNumber) {
    return imoNumber.toString(2).padStart(30, '0'); // 30 bits for IMO Number
  }
  
  function encodeDraught(draught) {
    return Math.round(draught * 10).toString(2).padStart(8, '0'); // Draught in 1/10 meters
  }
  
  function encodeAISStaticData(mmsi,imo,name,type,callSign,lengthToBow,lengthToStern,beam,draught) {
    const encodedMMSI = encodeMMSI(mmsi);
    const encodedIMONumber = encodeIMONumber(imo);
    const encodedName = encodeVesselName(name);
    const encodedType = type.toString(2).padStart(8, '0'); // 8 bits for vessel type
    const encodedCallSign = encodeCallSign(callSign);
    const encodedDimensions = encodeDimensions(lengthToBow, lengthToStern, beam);
    const encodedDraught = encodeDraught(draught);
    
    return encodedMMSI + encodedIMONumber + encodedName + encodedType + encodedCallSign + encodedDimensions + encodedDraught;
  }  
  
  
  // encode vessel dynamic data

  function encodeLatitude(latitude) {
    return Math.round(latitude * 600000).toString(2).padStart(27, '0');
  }
  
  function encodeLongitude(longitude) {
    return Math.round(longitude * 600000).toString(2).padStart(28, '0');
  }
  
  function encodeSpeedOverGround(speed) {
    return Math.round(speed * 10).toString(2).padStart(10, '0');
  }
  
  function encodeCourseOverGround(course) {
    return Math.round(course * 10).toString(2).padStart(12, '0');
  }
  
  function encodeHeading(heading) {
    return heading.toString(2).padStart(9, '0');
  }
  
  function encodeRateOfTurn(rateOfTurn) {
    return Math.round(rateOfTurn).toString(2).padStart(8, '0');
  }
  function encodeNavigationalStatus(status) {
    return status.toString(2).padStart(4, '0'); // 4 bits for navigational status
  }
  
  function encodeAISDynamicData(latitude,longitude,speedOverGround,courseOverGround,heading, navigationalStatus,rateOfTurn) {
    const encodedLat = encodeLatitude(latitude);
    const encodedLon = encodeLongitude(longitude);
    const encodedSpeed = encodeSpeedOverGround(speedOverGround);
    const encodedCourse = encodeCourseOverGround(courseOverGround);
    const encodedHeading = encodeHeading(heading);
    const encodedStatus = encodeNavigationalStatus(navigationalStatus); // 4 bits
    const encodedRateOfTurn = encodeRateOfTurn(rateOfTurn);
    
    return encodedLat + encodedLon + encodedSpeed + encodedCourse + encodedHeading + encodedStatus + encodedRateOfTurn;
  }
  
  // binary to NMEA payload

  function binaryToNMEAPayload(binaryString) {
    const sixBitAsciiTable = '0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]_^';
    let nmeaPayload = '';
    
    for (let i = 0; i < binaryString.length; i += 6) {
      const sixBitChunk = binaryString.substring(i, i + 6);
      const decimalValue = parseInt(sixBitChunk, 2);
      nmeaPayload += sixBitAsciiTable[decimalValue];
    }
    
    return nmeaPayload;
  }
  
  //construct NMEA sentence
  function constructNMEASentence(payload, messageType = 'AIVDM') {
    const nmeaPayload = binaryToNMEAPayload(payload);
    let nmeaSentence = `!${messageType},1,1,,A,${nmeaPayload},0*`;
  
    const checksum = calculateChecksum(nmeaSentence);
    nmeaSentence += checksum;
    
    return nmeaSentence;
  }

  // transmit AIS message

  // Construct the NMEA sentences for static and dynamic AIS data
function transmitAISData(vesselData) {
    // Encode the static vessel data into binary
    const staticPayloadBinary = encodeAISStaticData(mmsi,imo,name,type,callSign,lengthToBow,lengthToStern,beam,draught);
    
    // Encode the dynamic vessel data into binary
    const dynamicPayloadBinary =  encodeAISDynamicData(lat,lon,speed,course,heading, status,rateOfTurn);
    
    // Convert the binary payload into NMEA sentences
    const staticNMEA = constructNMEASentence(staticPayloadBinary);
    const dynamicNMEA = constructNMEASentence(dynamicPayloadBinary);
    
    console.log("Static NMEA Sentence:", staticNMEA);
    console.log("Dynamic NMEA Sentence:", dynamicNMEA);
    
    // NMEA post request
    fetch('http://transceiver.local/ais', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ static: staticNMEA, dynamic: dynamicNMEA })
    })
    .then(response => response.json())
    .then(data => console.log('Data transmitted successfully'))
    .catch(error => console.error('Transmission failed:', error));
  }
  
  // Call the function with the vessel data
//   transmitAISData(vesselData);
  
  
// function decimalToBinary(num, length) {
//     let binary = num.toString(2);
//     return binary.padStart(length, '0');
//   }
  
//   function binaryToSixBitASCII(binaryStr) {
//     const asciiTable = "0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVW`abcdefghijklmnopqrstuvw";
//     let encoded = "";
//     for (let i = 0; i < binaryStr.length; i += 6) {
//       const sixBitValue = parseInt(binaryStr.substr(i, 6), 2);
//       encoded += asciiTable[sixBitValue];
//     }
//     return encoded;
//   }
  
//   function calculateChecksum(nmeaSentence) {
//     let checksum = 0;
//     for (let i = 1; i < nmeaSentence.length; i++) {
//       checksum ^= nmeaSentence.charCodeAt(i);
//     }
//     return checksum.toString(16).toUpperCase().padStart(2, '0');
//   }
  
//   function formatNMEA0183(imo, mmsi, latitude, longitude, length, width, speed, course, heading, eta, timestamp) {
//     // Convert data to binary format
//     let binaryData = decimalToBinary(imo, 30) +
//                      decimalToBinary(mmsi, 30) +
//                      decimalToBinary(latitude, 28) +
//                      decimalToBinary(longitude, 27) +
//                      decimalToBinary(length, 10) +
//                      decimalToBinary(width, 10) +
//                      decimalToBinary(speed, 10) +
//                      decimalToBinary(course, 12) +
//                      decimalToBinary(heading, 9) +
//                      decimalToBinary(eta, 6)+
//                      decimalToBinary(timestamp, 6);
    
//     // Encode binary data to 6-bit ASCII
//     let encodedData = binaryToSixBitASCII(binaryData);
    
//     // Create the NMEA sentence
//     let nmeaSentence = `!AIVDM,1,1,,A,${encodedData},0`;
    
//     // Calculate the checksum
//     let checksum = calculateChecksum(nmeaSentence);
    
//     // Complete the NMEA sentence with checksum
//     return `${nmeaSentence}*${checksum}`;
//   }
  
  // Example use
//   const newmmsi = 123456789;
//   const latitude = 54320000;   // In 1/10000 minute
//   const longitude = 5400000;   // In 1/10000 minute
//   const newspeed = 125;           // In knots * 10
//   const newcourse = 140;          // Degrees
//   const newheading = 138;         // Degrees
//   const timestamp = 60;        // Time in seconds
  
//   const nmea0183Sentence = formatNMEA0183(mmsi, lat, lon, speed, course, heading, timestamp);
//   console.log("transceiver data:",nmea0183Sentence);

    // json replacer func
    function replacer(key, value) {
        // Filtering out properties
        if (typeof value === "string") {
          return undefined;
        }
        return value;
      }

    // transmit vessel data 
    const handleSubmit = async() =>{
        try {
            const res = await fetch('http://192.168.0.121:3000/data', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({
                    id,
                    name,
                    mmsi,
                    imo,
                    eni,
                    iso,
                    type,
                    typeSpecific,
                    lat,
                    lon,
                    speed,
                    course,
                    heading,
                    draught,
                    navStatus,
                    destination,
                    length,
                    width,
                    eta,
                    beam,
                    callSign
                })
            })
            const id = imo
            const result = await res.json()
            if(result) {
                setTransmitted(state='success')
                setShowModal(true)
                console.log("vessel data transmittted ", result)
            }
        } catch (error) {
            console.error('Error', error)
        }
    }
    const handleError = (errorMessage) =>{
        setErrors(prevState=>({...prevState, errorMessage}))
        return;  
    }

    // close the modal after data transmission
    const closeModal = () =>{

        setShowModal(false)
        setForm({
            name: "",
            mmsi: "",
            imo: "",
            eni: "",
            country_iso: "",
            type: "",
            typeSpecific: "",
            lat: Number(null),
            lon: Number(null),
            speed: Number(null),
            course: Number(null),
            heading: Number(null),
            draught: "",
            navStatus: "",
            destination: "",
            length: "",
            width: "",
            eta: ""
        })
    }

    useEffect(() => {
      const getLocation = async ()=>{
        let location = await Location.getCurrentPositionAsync({});
        setCurrentLocation(location)
        console.log(location)
      }
      getLocation()
    
    }, [])
    
  return (
    <SafeAreaView className='bg-primary h-full'>
        <Loader 
                isLoading={loadingstate}
            />
        <ScrollView headerShown>
        <View className='w-full justify-center h-full px-4'>
            <Text className='text-secondary text-center my-4 text-2xl font-bold'>Set up your ship details</Text>
            <FormField 
                title='Name (ship name)'
                placeholder='MORNING JUICE'
                value={name}
                error={errors.name}
                onFocus={()=>{
                    handleError(null)
                }}
                otherStyles='mt-7 mx-4'
                handleChangeText={(e)=> setName(e)}
            />
           <FormField 
                keyboardType='numeric'
                maxLength={7}
                title='IMO (7 digits)'
                placeholder='8765431'
                value={imo}
                error={errors.imo}
                otherStyles='mt-7 mx-4'
                handleChangeText={(e)=> setImo(e)}
                onFocus={()=>{
                    handleError(null)
                }}
            />
            <FormField 
                keyboardType='numeric'
                maxLength={9}
                title='MMSI (9 digits)'
                placeholder='098765434'
                value={mmsi}
                error={errors.mmsi}
                otherStyles='mt-7 mx-4'
                handleChangeText={(e)=> setMmsi(e)}
                onFocus={()=>{
                    handleError(null)
                }}
            />
            <FormField 
                keyboardType='numeric'
                maxLength={5}
                title='Call Sign'
                placeholder='3233'
                value={callSign}
                error={errors.callSign}
                otherStyles='mt-7 mx-4'
                handleChangeText={(e)=> setCallSign(e)}
                onFocus={()=>{
                    handleError(null)
                }}
            />
            <FormField 
                title='Country ISO'
                placeholder='SA'
                value={iso}
                error={errors.country_iso}
                otherStyles='mt-7 mx-4'
                handleChangeText={(e)=> setIso(e)}
                onFocus={()=>{
                    handleError(null)
                }}
            />
            <FormField 
                title='ENI'
                placeholder='eni'
                value={eni}
                error={errors.eni}
                otherStyles='mt-7 mx-4'
                handleChangeText={(e)=> setEni(e)}
                onFocus={()=>{
                    handleError(null)
                }}
            />
            <View>
                <Text className='text-base text-secondary mb-3 font-pbold'>ship Status</Text>
                <View className='w-full h-14 px-4 mb-3 bg-gray-600 rounded-2xl focus:border-secondary items-center'>
                    <RNPickerSelect
                       onFocus={()=>{
                        handleError(null)
                        }}
                        className='text-white text-bold'
                        onValueChange={(e)=> setNavStatus(e)}
                        items={[
                            {label:'under way using engine.',value: 'under way using engine.'},
                            {label:'at anchor',value:'at anchor'},
                            {label:'not under command',value:'not under command'},
                            {label:'restricted maneuverability.',value:'restricted maneuverability.'},
                            {label:'constrained by her draught',value:'constrained by her draught'},
                            {label:' moored.',value:' moored.'},
                            {label:'aground.',value:'aground.'},
                            {label:'engaged in fishing',value:'engaged in fishing'}
                        ]}
                    />
                    <View>
                        {errors && <Text className='text-red-700 my-2'>{errors.navigational_status}</Text>}
                    </View>
                </View>
            </View>
           
            <FormField 
                keyboardType='numeric'
                maxLength={7}
                title='Length'
                placeholder='150mm'
                value={length}
                error={errors.length}
                otherStyles='mt-7 mx-4'
                handleChangeText={(e)=> setLength(e)}
                onFocus={()=>{
                    handleError(null)
                }}
            />
            <FormField 
                keyboardType='numeric'
                maxLength={7}
                title='Width'
                placeholder='150mm'
                value={width}
                error={errors.width}
                otherStyles='mt-7 mx-4'
                handleChangeText={(e)=> setWidth(e)}
                onFocus={()=>{
                    handleError(null)
                }}
            />
            <FormField 
                keyboardType='numeric'
                maxLength={7}
                title='Beam'
                placeholder='150'
                value={beam}
                error={errors.beam}
                otherStyles='mt-7 mx-4'
                handleChangeText={(e)=> setBeam(e)}
                onFocus={()=>{
                    handleError(null)
                }}
            />
            <View>
                <Text className='text-base text-secondary mb-3 font-pbold'>Ship Type</Text>
                <View className='w-full h-14 px-4 mb-3 border-black-200 bg-gray-600 border-2 rounded-2xl focus:border-secondary items-center'>
                    <RNPickerSelect
                        onFocus={()=>{
                            handleError(null)
                        }}
                        onValueChange={(e)=> setType(e)}
                        items={
                            [
                                {label: 'Container ship',value: 'Container ship'},
                                {label: ' Bulk Carrier',value: ' Bulk Carrier'},
                                {label: 'Tanker Vessel',value: 70},
                                {label: 'Ro-Ro',value: 'Ro-Ro'},
                                {label: 'Tugboat',value: 'Tugboat'},
                                {label: ' Fishing vessel',value: ' Fishing vessel'},
                                {label: 'Research vessel',value: 'Research vessel'}
                            ]
                        }
                    />
                    <View>
                        {errors && <Text className='text-red-700 my-2'>{errors.type}</Text>}
                    </View>
                </View>
            </View>
            <FormField 
                title='Type Specific'
                placeholder='Supply Vessel'
                value={type_specific}
                error={errors.typeSpecific}
                otherStyles='mt-7 mx-4'
                handleChangeText={(e)=> setTypeSpecific(e)}
                onFocus={()=>{
                    handleError(null)
                }}
            />
            <FormField 
                title='Latitude'
                // placeholder={`${currentLocation.coords.latitude}`}
                editable={false}
                defaultValue={`${currentLocation && currentLocation.coords.latitude}`}
                // value={currentLocation.coords.latitude}
                error={errors.lat}
                otherStyles='mt-7 mx-4'
                handleChangeText={()=> setLat(currentLocation && currentLocation.coords.latitude)}
                onFocus={()=>{
                    handleError(null)
                }}
            />
            <FormField 
                title='Longitude'
                editable={false}
                defaultValue={`${currentLocation&& currentLocation.coords.longitude}`}
                error={errors.lon}
                otherStyles='mt-7 mx-4'
                handleChangeText={()=>setLon(currentLocation && currentLocation.coords.longitude)}
                onFocus={()=>{
                    handleError(null)
                }}
            />
            <FormField 
                keyboardType='numeric'
                title='Speed'
                placeholder='0'
                value={speed}
                error={errors.speed}
                otherStyles='mt-7 mx-4'
                handleChangeText={(e)=> setSpeed(e)}
                onFocus={()=>{
                    handleError(null)
                }}
            />
            <FormField 
                keyboardType='numeric'
                title='Course'
                placeholder='222'
                value={course}
                error={errors.course}
                otherStyles='mt-7 mx-4'
                handleChangeText={(e)=> setCourse(e)}
                onFocus={()=>{
                    handleError(null)
                }}
            />
            <FormField 
                keyboardType='numeric'
                title='Draught'
                placeholder='1200kw'
                value={draught}
                error={errors.draught}
                otherStyles='mt-7 mx-4'
                handleChangeText={(e)=> setDraught(e)}
                onFocus={()=>{
                    handleError(null)
                }}
            />
            <FormField 
                title='Destination'
                placeholder='Hong Kong'
                value={destination}
                error={errors.destination}
                otherStyles='mt-7 mx-4'
                handleChangeText={(e)=> setdestination(e)}
                onFocus={()=>{
                    handleError(null)
                }}
            />
            <FormField 
                title='Expected Time of Arrival (ETA)'
                placeholder='12092024'
                value={eta}
                error={errors.eta}
                otherStyles='mt-7 mx-4'
                handleChangeText={(e)=> setEta(e)}
                onFocus={()=>{
                    handleError(null)
                }}
            />
            <FormField 
                keyboardType='numeric'
                title='Heading'
                placeholder='heading'
                value={heading}
                error={errors.heading}
                otherStyles='mt-7 mx-4'
                handleChangeText={(e)=> setHeading(e)}
                onFocus={()=>{
                    handleError(null)
                }}
            />
            {/* //submit Message */}
            <ReactNativeModal isVisible={showModal}>
                <View className='bg-primary rounded-2xl mt-5 shadow-sm justify-center items-center my-3'>
                    <View className='my-5'><AntDesign name="checkcircle" size={50} color="white" className='mt-5 pt-5' /></View>
                    <Text className='text-3xl text-white font-pbold'>Transmitted</Text>
                    <Text className='text-white font-pregular '>Your vessel data has been transmitted!</Text>
                    <CustomButton 
                        title='Close'
                        handlePress={closeModal}
                        containerStyles=' my-4'
                    />
                </View>
            </ReactNativeModal>
            <CustomButton 
                title='Transmit Details'
                handlePress={validateform}
                containerStyles='w-full my-4'
            />
        </View>
        </ScrollView>
        <StatusBar backgroundColor=''/>
    </SafeAreaView>
  )
}

export default ShipDetails