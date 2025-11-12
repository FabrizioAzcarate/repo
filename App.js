import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Principal from "./principal";
import Detalles from "./detalles";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Inicio" component={Principal} />
        <Stack.Screen name="Detalle" component={Detalles} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
