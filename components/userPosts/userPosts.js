import { View, Text, Image } from 'react-native';
import React from 'react';
import UserProfileImage from '../userProfileImage/userProfileImage';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import {
  faBookmark,
  faEllipsisH,
  faHeart,
  faMessage,
} from '@fortawesome/free-solid-svg-icons';
import { styles } from './style';

const UserPosts = props => {
  return (
    <View style={styles.userPostContainer}>
      <View style={styles.user}>
        <View style={styles.userContainer}>
          <UserProfileImage
            profileImage={props.profileImage}
            imageDimensions={48}
          />
          <View style={styles.userTextContainer}>
            <Text style={styles.userName}>
              {props.firstName} {props.lastName}
            </Text>
            {props.location && (
              <Text style={styles.location}>{props.location}</Text>
            )}
          </View>
        </View>
        <FontAwesomeIcon icon={faEllipsisH} color="#79869F" size={32} />
      </View>
      <View style={styles.postImageContainer}>
        <Image source={props.image} style={styles.postImage} />
      </View>
      <View style={styles.userPostStats}>
        <View style={styles.userStatsButton}>
          <FontAwesomeIcon icon={faHeart} color="#79869F" />
          <Text style={styles.userPostsText}>{props.likes}</Text>
        </View>
        <View style={styles.userStatsButtonRight}>
          <FontAwesomeIcon icon={faMessage} color="#79869F" />
          <Text style={styles.userPostsText}>{props.comments}</Text>
        </View>
        <View style={{ flexDirection: 'row', marginLeft: 27 }}>
          <FontAwesomeIcon icon={faBookmark} color="#79869F" />
          <Text style={styles.userPostsText}>{props.bookmarks}</Text>
        </View>
      </View>
    </View>
  );
};

export default UserPosts;
