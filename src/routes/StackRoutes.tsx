import Home from "../screens/Home";
import Conta from "../screens/Conta";
import Servicos from "../screens/Servicos";
import Cadastro from "../screens/Cadastro";

import { createStackNavigator } from '@react-navigation/stack';
const {Navigator, Screen} = createStackNavigator();

export function StackRoutes() {
  return (
   <Navigator screenOptions={{headerShown:false}}>
    <Screen name='home' component={Home}></Screen>
    <Screen name='cadastro' component={Cadastro}></Screen>
    <Screen name='conta' component={Conta}></Screen>
    <Screen name='servicos' component={Servicos}></Screen>
  
  
   </Navigator>
  );
}