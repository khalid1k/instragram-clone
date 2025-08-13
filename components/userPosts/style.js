import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  userContainer: { flexDirection: 'row' },
  userTextContainer: { justifyContent: 'center', marginLeft: 10 },
  user: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  userName: {
    color: '#000',
    fontFamily: 'Inter_24pt-SemiBold',
    fontSize: 16,
  },
  location: {
    color: '#79869F',
    fontFamily: 'Inter_18pt-Regular',
    fontSize: 13,
    marginTop: 5,
    textAlign: 'left',
  },
  postImageContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },
  postImage: {
    borderRadius: 15,
  },
  userPostContainer: {
    marginTop: 35,
    borderBottomWidth: 1,
    paddingBottom: 20,
    borderBottomColor: '#EFF2F6',
  },
  userPostStats: { marginLeft: 10, flexDirection: 'row' },
  userStatsButton: { flexDirection: 'row' },
  userStatsButtonRight: { flexDirection: 'row', marginLeft: 27 },
  userPostsText: { marginLeft: 3, color: '#79869F' },
});
