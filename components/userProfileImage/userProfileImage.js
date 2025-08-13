import { View, Text, Image } from 'react-native';
import React from 'react';
import { styles } from './style';
const UserProfileImage = props => {
  return (
    <View style={[styles.userImageContainer, {borderRadius: props.imageDimensions}]}>
      <Image
        source={props.profileImage}
        style={{ width: props.imageDimensions, height: props.imageDimensions }}
      />
    </View>
  );
};

export default UserProfileImage;
