import React from 'react';
import { View, ScrollView, Dimensions } from 'react-native';

import { styles } from '~/styles/styles'
import { FCInput } from '~/components/FCInput'

export const Search = () => {

  const [searchText, setSearch] = React.useState('');
  const searchWidth = Dimensions.get('screen').width - 20

  return (
    <View style={{
      backgroundColor: 'white',
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column'
    }}
    >
      <View style={[styles.searchWrapper]}>
        <FCInput
          onChangeText={v => setSearch(v)}
          value={searchText}
          label="Search"
          style={{ width: searchWidth }}
        />
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        style={{ backgroundColor: 'white', flexGrow: 1 }}
      >
      </ScrollView>
    </View>
  );
};