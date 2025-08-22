import useTheme from "@/hooks/useTheme";
import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  const {colors} = useTheme()
  return <Tabs
    screenOptions={{
      tabBarActiveTintColor : colors.primary,
      tabBarInactiveTintColor : colors.text,
      tabBarStyle: {
        borderTopColor : colors.border,
        backgroundColor  : colors.surface,
        paddingTop : 20,
        paddingBottom: 20, 
        height: 90

      },
      tabBarLabelStyle:{
        fontSize: 14
      },
      headerShown : false,
      
    }}
  >
    <Tabs.Screen name="index" options={{
      title: "Todos",
      tabBarIcon : ({color , size}) => {
        return <Ionicons name="flash-outline" size={size} color={color}/>
      }
    }}/>
    <Tabs.Screen name="settings" options={{
      title: "Settings",
      tabBarIcon : ({color , size}) => {
        return <Ionicons name="settings-outline" size={size} color={color}/>
      }
    }}/>
  </Tabs>
}
