import useTheme from "@/hooks/useTheme"
import { createHomeStyles } from "@/styles/home.styles"
import { Ionicons } from "@expo/vector-icons"
import { LinearGradient } from "expo-linear-gradient"
import { TextInput, TouchableOpacity, View } from "react-native"

interface TodoInputProps{
    handleAdd : () => void, 
    setNewTodo : (prev : string) => void, 
    newTodo : string , 
    isEditing : boolean, 
    updateCLickedTodo : () => void
}
const TodoInput = ({handleAdd , setNewTodo , newTodo , isEditing , updateCLickedTodo}  : TodoInputProps) => {
    const { colors } = useTheme()
    const homeStyles = createHomeStyles(colors)

    
    return (
        <View style={homeStyles.inputSection}>
            <View style={homeStyles.inputWrapper}>
                <TextInput
                    style={homeStyles.input}
                    placeholder="Tasks to be done"
                    value={newTodo}
                    onChangeText={setNewTodo}
                    onSubmitEditing={handleAdd}
                    multiline
                    placeholderTextColor={colors.textMuted}
                />
                <TouchableOpacity
                    onPress={()=> {
                        if(!isEditing) {
                           handleAdd() 
                        }
                        else{
                            updateCLickedTodo()
                        }
                        }}
                    activeOpacity={0.8}
                    disabled={!newTodo.trim()}
                >
                    <LinearGradient
                        colors={newTodo.trim() ? colors.gradients.primary : colors.gradients.muted}
                        style={[homeStyles.addButton, !newTodo.trim() && homeStyles.addButtonDisabled]}
                    >
                        {!isEditing ? <Ionicons name="add" size={24} color={'#fff'} />: <Ionicons name="reload" size={24} color={'#fff'} />}
                    </LinearGradient>
                </TouchableOpacity>
            </View>


        </View>
    )
}

export default TodoInput
