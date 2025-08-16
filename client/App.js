import { AppRegistry, View, Text, Button } from 'react-native';
import React, { useState } from 'react';

function RpsApp() {
  const [result, setResult] = useState('');

  async function play(move) {
    const res = await fetch('http://localhost:3000/game/start', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ player: 'player1', move })
    });
    const { id } = await res.json();
    const res2 = await fetch(`http://localhost:3000/game/${id}/join`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ player: 'player2', move: Math.floor(Math.random()*3) })
    });
    const { winner } = await res2.json();
    setResult(winner);
  }

  return (
    <View style={{ padding: 20 }}>
      <Text>Rock Paper Scissors</Text>
      <Button title="Rock" onPress={() => play(0)} />
      <Button title="Paper" onPress={() => play(1)} />
      <Button title="Scissors" onPress={() => play(2)} />
      <Text>Winner: {result}</Text>
    </View>
  );
}

AppRegistry.registerComponent('RpsApp', () => RpsApp);
const rootTag = document.getElementById('root');
AppRegistry.runApplication('RpsApp', { rootTag });
