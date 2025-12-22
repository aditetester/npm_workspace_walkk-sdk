import { useEffect } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import WalkkSDK from 'walkk-sdk';

const App = () => {
  useEffect(() => {
    WalkkSDK.initialize()
      .then(() => {
        console.log('Walkk SDK initialized');
        Alert.alert('Success', 'Walkk SDK is working');
      })
      .catch(error => {
        console.error('Walkk SDK error:', error);
      });
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Hello World</Text>
      <Text style={styles.text}>Walkk SDK Demo App</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 18,
    color: 'white',
  },
});

export default App;
