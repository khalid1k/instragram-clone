import { View, Text, Image } from 'react-native';
import React from 'react';
import { styles } from './style';
import UserProfileImage from '../userProfileImage/userProfileImage';

const UserStory = props => {
  return (
    <View style={styles.storyContainer}>
      <UserProfileImage
        profileImage={props.profileImage}
        imageDimensions={65}
      />
      <Text style={styles.firstName}>{props.firstName}</Text>
    </View>
  );
};

export default UserStory;
