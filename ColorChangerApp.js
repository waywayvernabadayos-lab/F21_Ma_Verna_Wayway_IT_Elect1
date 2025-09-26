import React, { useState } from 'react';
import { View, Button, StyleSheet } from 'react-native';

export default function ColorChangerApp() {
  const [bgColor, setBgColor] = useState('white');

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>

      <Button title="white" onPress={() => setBgColor('white')} />
      <Button title="Light Green" onPress={() => setBgColor('lightgreen')} />
      <Button title="yellow" onPress={() => setBgColor('yellow')}/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 3, justifyContent: 'center', alignItems: 'center', padding: 20 }
});