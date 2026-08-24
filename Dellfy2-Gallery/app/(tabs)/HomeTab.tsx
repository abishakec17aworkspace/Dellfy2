import React from "react";
import {View,Text, Pressable}  from "react-native";

export default function HomeTab(){
    return (<View>
        <Text>Homepage</Text>
        <Pressable >
            <Text>press to index</Text>
        </Pressable>
    </View>);
}