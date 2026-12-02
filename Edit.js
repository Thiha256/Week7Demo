import React, {useState} from 'react';
import {Alert, View, Button, Text, TextInput} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Edit = ({navigation, route}) => {
    const setData = async (value) => {
        AsyncStorage.setItem("alphadata", value);
        navigation.navigate("Home");
    };
    const [letter, setLetter] = useState(route.params.key);
    return (
        <View style={{marginTop: 40}}>
            <Text>Letter:</Text>
            <TextInput value={letter} maxLength={1} style={{borderWidth: 1}} onChangeText={(text) => setLetter(text)}/>
            <View style={{flexDirection: "row"}}>
                <View style={{margin: 10, flex: 1}}>
                    <Button title='Save'
                            onPress={() => {
                                let mydata = JSON.parse(route.params.datastring);
                                let indexnum = 1
                                if (route.params.type == "Vowels") {
                                    indexnum = 0;
                                }
                                mydata[indexnum].data[route.params.index].key = letter;          // (b)
                                let stringdata = JSON.stringify(mydata);                       // (c)
                                setData(stringdata);
                            }
                            }
                    />
                </View>
                <View style={{margin: 10, flex: 1}}>
                    <Button title='Delete'
                            onPress={() => {
                                let indexnum = 1
                                if (route.params.type == "Vowels") {
                                    indexnum = 0;
                                }
                                Alert.alert("Are you sure?", '',
                                    [{
                                        text: 'Yes', onPress: () => {
                                            let mydata = JSON.parse(route.params.datastring);              // (a)
                                            mydata[indexnum].data.splice(route.params.index, 1);            // (b)
                                            let stringdata = JSON.stringify(mydata);                       // (c)
                                            setData(stringdata);
                                        }
                                    },
                                        {text: 'No'}])
                            }
                            }
                    />
                </View>
            </View>
        </View>
    );
};

export default Edit;