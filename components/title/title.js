import { Text } from 'react-native';
import React from 'react';
import { styles } from './style';
import PropTypes from 'prop-types';

const Title = props => {
  return <Text style={styles.title}>{props.title}</Text>;
};

Title.PropTypes = {
  title: PropTypes.string.isRequired,
};

export default Title;
