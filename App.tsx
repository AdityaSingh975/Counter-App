import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Homescreen from "./src/components/HomeScreen.js"
const App = () => {
  return (
    <View style={{marginTop:40, alignItems:"center", justifyContent:"center"}}>
      <Text style={{fontSize:30, fontWeight:"bold", fontStyle:"italic"}}>Counter App</Text>
      <Homescreen/>
    </View>
  )
}

export default App

const styles = StyleSheet.create({})