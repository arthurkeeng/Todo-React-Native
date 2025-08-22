import { api } from "@/convex/_generated/api"
import useTheme from "@/hooks/useTheme"
import { createSettingsStyles } from "@/styles/settings.styles"
import { Ionicons } from "@expo/vector-icons"
import { useMutation } from "convex/react"
import { LinearGradient } from "expo-linear-gradient"
import { Alert, Text, TouchableOpacity, View } from "react-native"

const Dangerzone = () => {
    const clearAllTodos = useMutation(api.todo.clearAllTodos)

    const {colors } = useTheme()
    const settingStyles = createSettingsStyles(colors)

    const handleResetApp = async() => {
        Alert.alert("Reset App" , "This will delete ALL todos permanently. This action cannot be undone",
        [
            {text : "Cancel" , style : "cancel"},
            {text : "Delete" , style : "destructive", 
                onPress : async() => {
                    try {
                        const result = await clearAllTodos()
                        Alert.alert("App Reset",
                            `Successfully deleted all todos. Your app has been reset`
                        )
                        
                    } catch (error) {
                        Alert.alert("Failed to clear all todos")
                    }
                }
            },
        ]
        )
    }
  return (
    <LinearGradient colors={colors.gradients.surface} 
        style={settingStyles.section}
    >
        <Text style={settingStyles.sectionTitleDanger}>Danger Zone</Text>

        <TouchableOpacity style ={[settingStyles.actionButton , {borderBottomWidth : 0}]}
        onPress={handleResetApp}
        activeOpacity={0.8}
        >
            <View style ={settingStyles.actionLeft}>
                <LinearGradient colors={colors.gradients.danger} style = {settingStyles.actionIcon}>
                    <Ionicons name="trash" size={18} color={"#fff"}></Ionicons>
                </LinearGradient>
                <Text style ={settingStyles.actionTextDanger}>Reset App</Text>

            </View>
            <Ionicons name="chevron-forward" size={18} color={colors.textMuted}/>
        </TouchableOpacity>
    </LinearGradient>
  )
}

export default Dangerzone
