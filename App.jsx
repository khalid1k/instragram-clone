import { FlatList, Text, TouchableOpacity, View , ListHeaderComponent} from 'react-native';
import Title from './components/title/title';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import UserStory from './components/userStory/userStory';
import { globalStyle } from './assets/styles/globalStyle';
import { useEffect, useState } from 'react';
import UserPosts from './components/userPosts/userPosts';

const userStories = [
  {
    firstName: 'Khalid',
    id: 1,
    profileImage: require("./assets/images/default_profile.png")
  },
  {
    firstName: 'Hanzala',
    id: 2,
    profileImage: require("./assets/images/default_profile.png")
  },
  {
    firstName: 'Jawad',
    id: 3,
    profileImage: require("./assets/images/default_profile.png")
  },
  {
    firstName: 'Hamza',
    id: 4,
    profileImage: require("./assets/images/default_profile.png")
  },
  {
    firstName: 'Ahmed',
    id: 5,
    profileImage: require("./assets/images/default_profile.png")
  },
  {
    firstName: 'Abid',
    id: 6,
    profileImage: require("./assets/images/default_profile.png")
  },
  {
    firstName: 'Naveed',
    id: 7,
    profileImage: require("./assets/images/default_profile.png")
  },
  {
    firstName: 'Waqar',
    id: 8,
    profileImage: require("./assets/images/default_profile.png")
  },
  {
    firstName: 'Mehmood',
    id: 9,
    profileImage: require("./assets/images/default_profile.png")
  },
  {
    firstName: 'Ali',
    id: 10,
    profileImage: require("./assets/images/default_profile.png")
  },
  {
    firstName: 'Ijaz',
    id: 11,
    profileImage: require("./assets/images/default_profile.png")
  },
  {
    firstName: 'Muzamil',
    id: 12,
    profileImage: require("./assets/images/default_profile.png")
  },
  {
    firstName: 'Skindar',
    id: 13,
    profileImage: require("./assets/images/default_profile.png")
  },
  {
    firstName: 'Mugees',
    id: 14,
    profileImage: require("./assets/images/default_profile.png")
  },
  {
    firstName: 'Zainab',
    id: 15,
    profileImage: require("./assets/images/default_profile.png")
  },
  {
    firstName: 'Mugees',
    id: 16,
    profileImage: require("./assets/images/default_profile.png")
  },
]
const userPosts = [
  {
    firstName: 'Khalid',
    lastName: 'Mehmood',
    location: 'Lahore',
    likes: 2202,
    comments: 23,
    bookmarks: 9,
    image: require("./assets/images/default_post.png"),
    profileImage: require("./assets/images/default_profile.png"),
    id: 1,
  },
  {
    firstName: 'Hanzala',
    lastName: 'Kamil',
    location: 'Lahore',
    likes: 2290,
    comments: 29,
    bookmarks: 89,
    image: require("./assets/images/default_post.png"),
    profileImage: require("./assets/images/default_profile.png"),
    id: 2,
  },
  {
    firstName: 'Ahmed',
    lastName: 'Asim',
    location: 'Lahore',
    likes: 7890,
    comments: 908,
    bookmarks: 89,
    image: require("./assets/images/default_post.png"),
    profileImage: require("./assets/images/default_profile.png"),
    id: 3,
  },
  {
    firstName: 'Hamza',
    lastName: 'Yousaf',
    location: 'Lahore',
    likes: 24552,
    comments: 6789,
    bookmarks: 890,
    image: require("./assets/images/default_post.png"),
    profileImage: require("./assets/images/default_profile.png"),
    id: 4,
  },
  {
    firstName: 'Jawad',
    lastName: 'Asalam',
    location: 'Sargoda',
    likes: 222,
    comments: 6,
    bookmarks: 2,
    image: require("./assets/images/default_post.png"),
    profileImage: require("./assets/images/default_profile.png"),
    id: 5,
  },
]

function App() {
  const userStoriesPageSize = 6;
  const [userStoriesCurrentPage, setUserStoriesCurrentPage] = useState(1);
  const [userStoriesRenderedData, setUserStoriesRenderedData] = useState([]);
  const [isLoadingUserStories, setIsLoadingUserStories] = useState(false);


  const userPostsPageSize = 6;
  const [userPostsCurrentPage, setUserPostsCurrentPage] = useState(1);
  const [userPostsRenderedData, setUserPostsRenderedData] = useState([]);
  const [isLoadingUserPosts, setIsLoadingUserPosts] = useState(false);

  const pagination = (database, currentPage, pageSize) => {
    const startIndex = (currentPage - 1)* pageSize;
    const endIndex = startIndex + pageSize;
    if(startIndex >= database.length){
      return [];
    }
    return database.slice(startIndex, endIndex)
  }

  useEffect(()=>{
    setIsLoadingUserStories(true)
    const getInitialData = pagination(userStories, 1, userStoriesPageSize)
    setUserStoriesRenderedData(getInitialData)
    setIsLoadingUserStories(false)
  }, [])
  return (
    <View>
      <View style={globalStyle.userPostsContainer}>
        <FlatList
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={<>
          <View style = {globalStyle.header}>
          <Title title = 'Let’s Explore '/>
        <TouchableOpacity style = {globalStyle.messageIcon}>
        <FontAwesomeIcon icon={faEnvelope} color='#898DAE' size={20} />
        <View style={globalStyle.messageContainer}>
          <Text style={globalStyle.messageNumber}>2</Text>
        </View>
        </TouchableOpacity>
      </View>
        
      <View style={globalStyle.userStoryContainer}>
          <FlatList 
          horizontal={true}
           showsHorizontalScrollIndicator={false}
           onEndReachedThreshold={0.5}
           onEndReached={() => {
            if(isLoadingUserStories){
              return;
            }
            setIsLoadingUserStories(true)
            const contentToAppend = pagination(userStories, userStoriesCurrentPage + 1, userStoriesPageSize);
            if(contentToAppend.length > 0){
              setUserStoriesCurrentPage(userStoriesCurrentPage + 1)
              setUserStoriesRenderedData(prev => [...prev, ...contentToAppend]) 
            }
           }}
          data={userStoriesRenderedData} renderItem={({item})=> <UserStory profileImage={item.profileImage} firstName={item.firstName}/>} 
           keyExtractor={(item)=>item.id}
           
           />
      </View>
          </>}
          data={userPosts}
          renderItem={({item}) => <UserPosts firstName={item.firstName}
            lastName={item.lastName}
            bookmarks={item.bookmarks}
            image={item.image}
            likes={item.likes}
            comments={item.comments}
            location={item.location}
            profileImage={item.profileImage}
          />}
          keyExtractor={(item) => item.id}
        />
      </View>
    </View>
  );
}


export default App;
