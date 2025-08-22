import Dangerzone from "@/components/dangerzone";
import Preferences from "@/components/preferences";
import ProgressStats from "@/components/progress_stats";
import useTheme from "@/hooks/useTheme";
import { createSettingsStyles } from "@/styles/settings.styles";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";

const Settings = () =>{
  
  
  const {colors } = useTheme( )

  const settingsStyles = createSettingsStyles(colors)
    return (
      <LinearGradient colors={colors.gradients.background} style = {settingsStyles.container}>


        <SafeAreaView
        style={settingsStyles.safeArea}
        >
          <View style ={settingsStyles.header}>
          <View style = {settingsStyles.titleContainer}>
          <LinearGradient colors={colors.gradients.primary}
          style = {settingsStyles.iconContainer}
          >
            <Ionicons name="settings" size={28} color={"#fff"}/>
          </LinearGradient>
            <Text style ={settingsStyles.title}>
                Settings
            </Text>
          </View>
          </View>
          <ScrollView
          style ={settingsStyles.scrollView}
          contentContainerStyle ={settingsStyles.content}
          showsVerticalScrollIndicator ={false}

          >
            <ProgressStats/>
            {/* preferences */}
            <Preferences/>

            {/* Danger zone */}

            <Dangerzone/>
          </ScrollView>
        </SafeAreaView>
      </LinearGradient>
    )
}

const styles = StyleSheet.create({
        mob : {
          flex: 1,
        justifyContent: "center",
        alignItems: "center",
        fontSize : 40
      },
      link : {
        marginTop : 20
      }
      
})
export default Settings;