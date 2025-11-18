import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function App() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>React Native Flexbox Examples</Text>


      <Text style={styles.sectionTitle}>Flex Direction (row)</Text>
      <View style={{flexDirection: 'row'}}>
        <View style={{width: 50, height: 50, backgroundColor: 'red'}} />
        <View style={{width: 50, height: 50, backgroundColor: 'green'}} />
        <View style={{width: 50, height: 50, backgroundColor: 'blue'}} />
      </View>

      <Text style={styles.sectionTitle}>Flex Direction (column)</Text>
      <View style={{flexDirection: 'column'}}>
        <View style={{width: 50, height: 50, backgroundColor: 'red'}} />
        <View style={{width: 50, height: 50, backgroundColor: 'green'}} />
        <View style={{width: 50, height: 50, backgroundColor: 'blue'}} />
      </View>


      <Text style={styles.sectionTitle}>Justify Content (flex-start)</Text>
      <View style={{flexDirection: 'row', justifyContent: 'flex-start'}}>
        <View style={{width: 50, height: 50, backgroundColor: 'red'}} />
        <View style={{width: 50, height: 50, backgroundColor: 'green'}} />
        <View style={{width: 50, height: 50, backgroundColor: 'blue'}} />
      </View>

      <Text style={styles.sectionTitle}>Justify Content (center)</Text>
      <View style={{flexDirection: 'row', justifyContent: 'center'}}>
        <View style={{width: 50, height: 50, backgroundColor: 'red'}} />
        <View style={{width: 50, height: 50, backgroundColor: 'green'}} />
        <View style={{width: 50, height: 50, backgroundColor: 'blue'}} />
      </View>

      <Text style={styles.sectionTitle}>Justify Content (flex-end)</Text>
      <View style={{flexDirection: 'row', justifyContent: 'flex-end'}}>
        <View style={{width: 50, height: 50, backgroundColor: 'red'}} />
        <View style={{width: 50, height: 50, backgroundColor: 'green'}} />
        <View style={{width: 50, height: 50, backgroundColor: 'blue'}} />
      </View>

      <Text style={styles.sectionTitle}>Justify Content (space-around)</Text>
      <View style={{flexDirection: 'row', justifyContent: 'space-around'}}>
        <View style={{width: 50, height: 50, backgroundColor: 'red'}} />
        <View style={{width: 50, height: 50, backgroundColor: 'green'}} />
        <View style={{width: 50, height: 50, backgroundColor: 'blue'}} />
      </View>

      <Text style={styles.sectionTitle}>Justify Content (space-between)</Text>
      <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
        <View style={{width: 50, height: 50, backgroundColor: 'red'}} />
        <View style={{width: 50, height: 50, backgroundColor: 'green'}} />
        <View style={{width: 50, height: 50, backgroundColor: 'blue'}} />
      </View>

      {/* Align Items Example */}
      <Text style={styles.sectionTitle}>Align Items (flex-start)</Text>
      <View style={{flexDirection: 'row', alignItems: 'flex-start', height: 100}}>
        <View style={{width: 50, height: 50, backgroundColor: 'red'}} />
        <View style={{width: 50, height: 50, backgroundColor: 'green'}} />
        <View style={{width: 50, height: 50, backgroundColor: 'blue'}} />
      </View>

      <Text style={styles.sectionTitle}>Align Items (center)</Text>
      <View style={{flexDirection: 'row', alignItems: 'center', height: 100}}>
        <View style={{width: 50, height: 50, backgroundColor: 'red'}} />
        <View style={{width: 50, height: 50, backgroundColor: 'green'}} />
        <View style={{width: 50, height: 50, backgroundColor: 'blue'}} />
      </View>

      <Text style={styles.sectionTitle}>Align Items (flex-end)</Text>
      <View style={{flexDirection: 'row', alignItems: 'flex-end', height: 100}}>
        <View style={{width: 50, height: 50, backgroundColor: 'red'}} />
        <View style={{width: 50, height: 50, backgroundColor: 'green'}} />
        <View style={{width: 50, height: 50, backgroundColor: 'blue'}} />
      </View>

      <Text style={styles.sectionTitle}>Align Items (stretch)</Text>
      <View style={{flexDirection: 'row', alignItems: 'stretch', height: 100}}>
        <View style={{width: 50, backgroundColor: 'red'}} />
        <View style={{width: 50, backgroundColor: 'green'}} />
        <View style={{width: 50, backgroundColor: 'blue'}} />
      </View>

      {/* Align Self Example */}
      <Text style={styles.sectionTitle}>Align Self</Text>
      <View style={{flexDirection: 'row', height: 100}}>
        <View style={{width: 50, height: 50, backgroundColor: 'red', alignSelf: 'flex-start'}} />
        <View style={{width: 50, height: 50, backgroundColor: 'green'}} />
        <View style={{width: 50, height: 50, backgroundColor: 'blue', alignSelf: 'flex-end'}} />
      </View>

      {/* Flex Wrap Example */}
      <Text style={styles.sectionTitle}>Flex Wrap (wrap)</Text>
      <View style={{flexDirection: 'row', flexWrap: 'wrap'}}>
        <View style={{width: 50, height: 50, backgroundColor: 'red'}} />
        <View style={{width: 50, height: 50, backgroundColor: 'green'}} />
        <View style={{width: 50, height: 50, backgroundColor: 'blue'}} />
        <View style={{width: 50, height: 50, backgroundColor: 'red'}} />
        <View style={{width: 50, height: 50, backgroundColor: 'green'}} />
        <View style={{width: 50, height: 50, backgroundColor: 'blue'}} />
      </View>

      {/* Flex Example */}
      <Text style={styles.sectionTitle}>Flex</Text>
      <View style={{flexDirection: 'row'}}>
        <View style={{flex: 1, height: 50, backgroundColor: 'red'}} />
        <View style={{flex: 2, height: 50, backgroundColor: 'green'}} />
        <View style={{flex: 3, height: 50, backgroundColor: 'blue'}} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
  },
});