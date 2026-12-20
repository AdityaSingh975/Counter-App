import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { reset } from 'colors'
const HomeScreen = () => {
  const [counter, setcounter] = useState(0);
  return (
    <View>
      <Text style={{marginTop:40, 
        textAlign:"center", fontSize:30,
         fontWeight:"bold", color:"pink"}}>{counter}</Text>
    <View style={styles.container}>
       <TouchableOpacity onPress={()=>setcounter(counter+1)}><Text style={styles.add}>+</Text></TouchableOpacity>
      <TouchableOpacity onPress={()=>setcounter(counter-1)}><Text style={styles.subpraction}>-</Text></TouchableOpacity>
      <TouchableOpacity onPress={()=>setcounter(0)}><Text style={styles.reset}>Reset</Text></TouchableOpacity>
    </View>
    </View>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
  container:{
    flexDirection:"row",
    marginTop:40,
    alignItems:"center",
  },
  add:{
    fontSize:30,
    margin:10,
    height:50,
    width:50,
    backgroundColor:"green",
    textAlign:"center",
    padding:7,
    borderRadius:30,
  },
  subpraction:{
    fontSize:40,
    margin:10,
    height:50,
    width:50,
    backgroundColor:"red",
    textAlign:"center",
    padding:1,
    borderRadius:30,
  },
  reset:{
    fontSize:30,
    margin:10,
    height:50,
    width:150,
    backgroundColor:"green",
    textAlign:"center",
    padding:7,
    borderRadius:30,
  }
})