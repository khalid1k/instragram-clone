import { View, Text, FlatList, StyleSheet } from 'react-native';
import React from 'react';
const data = [
  { id: '1', title: 'Khalid', picture: 'jdjjd' },
  { id: '2', title: 'ijaz', picture: 'kdhhd' },
  { id: '3', title: 'Nadeem', picture: 'kdhhd' },
  { id: '4', title: 'Rizwan', picture: 'kdhhd' },
  { id: '5', title: 'Anser', picture: 'kdhhd' },
];
const Profile = () => {
  const Item = ({ title }) => (
    <View style={styles.profile}>
      <View style={styles.profileInner}>
        <Text style={styles.text}>{title.charAt(0)}</Text>
      </View>
    </View>
  );

  return (
    <FlatList
      style={styles.main}
      data={data}
      renderItem={({ item }) => <Item title={item.title} />}
      keyExtractor={item => item.id}
    />
  );
};

export default Profile;

const styles = StyleSheet.create({
  main: {
    flexDirection: 'row',
    gap: 3,
  },
  profile: {
    width: 65,
    height: 65,
    borderRadius: 100,
    borderColor: '#F35BAC',
    borderWidth: 1,
    padding: 3,
  },
  profileInner: {
    backgroundColor: '#C4C4C4',
    borderRadius: 100,
    width: 55,
    height: 55,
  },
  text: { color: 'black', fontSize: 16 },
});
