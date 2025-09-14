import { StatusBar } from 'expo-status-bar';
import { 
  StyleSheet, 
  Text, 
  View, 
  FlatList, 
  Image,
  TextInput, 
  TouchableOpacity, 
  Dimensions,
  Platform,
  ScrollView,
  Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons'; 
import * as ImagePicker from 'expo-image-picker'; 

const { width, height } = Dimensions.get('window');

const scale = (size: number) => (width / 375) * size;
const verticalScale = (size: number) => (height / 812) * size;
const moderateScale = (size: number, factor = 0.5) => size + (scale(size) - size) * factor;

export default function App() {
  interface Item {
    id: number;
    image: any;
  }
  
  interface settings {
    id: number;
    text: string;
    item: string;
  }
  
  const settingsOptions: settings[] = [
    { id: 1, text: 'Size', item: '1080 X 1920 px >' },
    { id: 2, text: 'Category', item: 'Food and beverage >' },
  ];
  
  const items: Item[] = [
    { id: 1, image: require('./assets/image1.jpeg') },
    { id: 2, image: require('./assets/image2.jpg') },
    { id: 3, image: require('./assets/image3.jpg') },
    { id: 4, image: require('./assets/image4.jpg') },
  ];

  // Function to handle image selection
  const pickImage = async () => {
    try {
      // Request permissions
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
      if (status !== 'granted') {
        Alert.alert('Permission required', 'Sorry, we need camera roll permissions to make this work!');
        return;
      }

      // image picker
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });

      if (!result.canceled) {
        
        console.log('Selected image URI:', result.assets[0].uri);
     
        Alert.alert('Image Selected', 'Image has been successfully selected!');
      }
    } catch (error) {
      console.error('Error picking image:', error);
      Alert.alert('Error', 'Failed to pick image. Please try again.');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.iconCont}>
            <Ionicons  name="close" size={moderateScale(34)} color="white" />
         </View>
      <ScrollView 
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.box}>
         
          <View style={styles.textContainer}>
            <View style={styles.boxline}>
       <Text style={styles.title}>Smart Script</Text>
            <View style={styles.underlines}></View>
            </View>
            <Text style={styles.subtitle}>Advance Script</Text>
          </View>
          <Text style={styles.heading}>What type of Poster do you want to create</Text>
          
          <FlatList
            data={items}
            renderItem={({ item }) => (
              <View style={styles.imageContainer}>
                <Image source={item.image} style={styles.image} />
               
              </View>
            )}
            keyExtractor={(item) => item.id.toString()}
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.flatListContent}
          />
        </View>
        
        <View style={styles.boxText}>
          <TextInput
            multiline={true}
            numberOfLines={6}
            placeholder="stunning promotional image of a
            deliciously decorated cake, emphasizing its layers, frosting, and
            toppings in an enticing setting."
            style={styles.textInput}
            placeholderTextColor="white"
          />
          
          <TouchableOpacity 
            style={styles.addImageButton}
            onPress={pickImage} 
          >
            <Ionicons name="image-outline" size={moderateScale(24)} color="#3a3838ff" />
           
          </TouchableOpacity>
        </View>
        
        <View style={styles.settingsContainer}>
          <Text style={styles.settingsTitle}>Settings</Text>
          {settingsOptions.map((option) => (
            <View key={option.id} style={styles.optionRow}>
              <Text style={styles.optionText}>{option.text}</Text>
              <Text style={styles.optionValue}>{option.item}</Text>
            </View>
          ))}
        </View>
        
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.generateButton}
            onPress={() => {
              //
            }}
          >
            <Text style={styles.buttonText}>Generate</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  scrollContainer: {
    paddingTop: Platform.OS === 'ios' ? verticalScale(50) : verticalScale(30),
    paddingHorizontal: moderateScale(15),
    paddingBottom: verticalScale(20),
  },
  box: {
    alignItems: 'center',
    marginBottom: verticalScale(20),
  },
  textContainer: {
    marginBottom: verticalScale(20),
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: moderateScale(20),
  },
  title: {
    fontSize: moderateScale(20),
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'white',
  },
  subtitle: {
    fontSize: moderateScale(20),
    textAlign: 'center',
    color: 'white',
  },
  heading: {
    fontSize: moderateScale(19),
    marginBottom: verticalScale(20),
    textAlign: 'center',
    color: "white",
    lineHeight: moderateScale(34),
    width:520
  },
  flatListContent: {
    paddingHorizontal: moderateScale(5),
  },
  imageContainer: {
    alignItems: 'center',
    marginHorizontal: moderateScale(8),
  },
  image: {
    width: width * 0.28,
    height: width * 0.28,
    resizeMode: 'cover',
    borderRadius: moderateScale(10),
  },
  label: {
    color: 'white',
    marginTop: verticalScale(5),
    fontSize: moderateScale(14),
  },
  boxText: {
    backgroundColor: '#242323ff',
    padding: moderateScale(10),
    borderRadius: moderateScale(10),
    marginBottom: verticalScale(20),
    minHeight: height * 0.25,
  },
  textInput: {
    height: height * 0.18,
    borderColor: 'white',
    borderWidth: 0,
    paddingHorizontal: moderateScale(10),
    width: '100%',
    alignSelf: 'center',
    borderRadius: moderateScale(5),
    textAlignVertical: 'top',
    fontSize: moderateScale(20),
    color: 'white',
  },
  addImageButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    padding: moderateScale(10),
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    marginTop: verticalScale(5),
    
  },
  addImageText: {
    marginLeft: moderateScale(8),
    color: '#3a3838ff',
    fontSize: moderateScale(16),
  },
  settingsContainer: {
    marginBottom: verticalScale(20),
  },
  settingsTitle: {
    fontSize: moderateScale(20),
    fontWeight: 'bold',
    color: "white",
    marginBottom: verticalScale(10),
  },
  optionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: verticalScale(10),
    borderBottomWidth: 1,
    borderBottomColor: '#333',
    backgroundColor:"#242323ff",
    paddingHorizontal: moderateScale(10),
    
  },
  optionText: {
    fontSize: moderateScale(16),
    color: "white",
  },
  optionValue: {
    fontSize: moderateScale(16),
    color: "#3a3838ff",
  },
  buttonContainer: {
    alignItems: 'center',
  },
  generateButton: {
    backgroundColor: 'white',
    padding: moderateScale(15),
    borderRadius: moderateScale(10),
    alignItems: 'center',
    width: width * 0.9,
  },
  buttonText: {
    color: 'black',
    fontSize: moderateScale(16),
    fontWeight: 'bold',
  },
  iconCont:{
      margin:20,
      marginBottom: 20,
    justifyContent:"flex-start"
  },
  underlines:{
    height:5,
    width:132,
    backgroundColor:"#182a5bff" 
  },
  boxline:{
flexDirection:"column"
  }
});