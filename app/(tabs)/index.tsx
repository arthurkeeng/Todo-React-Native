import EmptyState from "@/components/empty_state";
import Header from "@/components/header";
import LoadingSpinner from "@/components/loading_spinner";
import TodoInput from "@/components/todo_input";
import { api } from "@/convex/_generated/api";
import { Doc, Id } from "@/convex/_generated/dataModel";
import useTheme from "@/hooks/useTheme";
import { createHomeStyles } from "@/styles/home.styles";
import { Ionicons } from "@expo/vector-icons";
import { useMutation, useQuery } from "convex/react";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import { Alert, FlatList, SafeAreaView, Text, TouchableOpacity, View } from "react-native";


type Todo = Doc<"todo">

export default function Index() {
  const { toggleDarkMode, colors } = useTheme()
  const toggleTodo = useMutation(api.todo.toggleTodo)
  const addTodos = useMutation(api.todo.addTodo);
  // style sheet
  let homeStyles = createHomeStyles(colors);
  const todos = useQuery(api.todo.getTodos);
  const updateTodo = useMutation(api.todo.updateTodo)
  const deleteTodo = useMutation(api.todo.deleteTodo)

  // States
  const [newTodo, setNewTodo] = useState("")
  const [id , setId] = useState<Id<"todo">>()

  // switch icons if we are editing 
  const [isEditing , setIsEditing] = useState(false)
  
  const isLoading = todos === undefined;

  const deleteClickedTodo = async (id : Id<"todo">) =>{
    Alert.alert("Delete Todo", "Are you sure you want to delete this item",
      [
        {text : "Cancel" , style: "cancel"},
        {text : "Delete" , style: "destructive",
          onPress : ( ) => deleteTodo({id})
        },

      ]
    )
    
  }

  const handleAddTodo = async () => {
          if (newTodo.trim()) {
              try {
                  await addTodos({
                      text: newTodo.trim()
                  })
                  setNewTodo("")
                  console.log('submitted')
              } catch (error) {
                  console.log("Error adding todo :", error)
                  Alert.alert("Failed to add todo")
              }
  
  
          }
  
  }

  const handleUpdate = async (id : Id<"todo">) =>{
      try {
        setIsEditing(true)
          let td = todos?.find(todo => todo._id == id)
          td && setId(td?._id)
          td && setNewTodo(td?.text)

      } catch (error) {
        Alert.alert("Failed to fetch todo");
      }
  }
  const updateCLickedTodo = async () =>{
    console.log("currently here")
    try {
      id && await updateTodo({id , text : newTodo})
      setNewTodo("")
      setIsEditing(false)
      setId(undefined)

    } catch (error) {
      Alert.alert("Failed to Update Todo" , "Please Try Again")
    }
  }
  const handleToggleTodo = async (id: Id<"todo">) => {
    try {
      await toggleTodo({ id })
    } catch (error) {
      Alert.alert("Error Updating Todo", "Please Try Again")
    }
  }
  if (isLoading) {
    return <LoadingSpinner />
  }

  const renderTodoItem = ({ item }: { item: Todo }) => {
    return (
      <View style={homeStyles.todoItemWrapper}>
        <LinearGradient colors={colors.gradients.surface}
          style={homeStyles.todoItem}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <TouchableOpacity
            style={homeStyles.checkbox}
            activeOpacity={0.8}
            onPress={() => {
              handleToggleTodo(item._id)
            }}
          >
            <LinearGradient
              colors={item.isComplete ? colors.gradients.success : colors.gradients.muted}
              style={[
                homeStyles.checkboxInner, {
                  borderColor: item.isComplete ? "transparent" : colors.border

                }
              ]}
            >
              {item.isComplete && <Ionicons name="checkmark" size={18}
                color={'#fff'}
              />}

            </LinearGradient>


          </TouchableOpacity>

          <View
          style ={homeStyles.todoTextContainer}
          >
            <Text
              style={[
                homeStyles.todoText, item.isComplete && {
                  textDecorationLine: "line-through",
                  color: colors.textMuted,
                  opacity: 0.7
                }
              ]}
            >
              {item.text}
            </Text>
            <View style={homeStyles.todoActions}>
              <TouchableOpacity
              onPress={()=>{handleUpdate(item._id)}}
              activeOpacity={0.8}
              >
                <LinearGradient
                colors={colors.gradients.warning}
                style = {homeStyles.actionButton}
                >
                  <Ionicons name="pencil" color={'#fff'}/>
                </LinearGradient>
              </TouchableOpacity>
              <TouchableOpacity
              onPress={()=> deleteClickedTodo(item._id)}
              activeOpacity={0.8}
              >
                <LinearGradient
                colors={colors.gradients.danger}
                style = {homeStyles.actionButton}
                >
                  <Ionicons name="trash" color={'#fff'}/>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        </LinearGradient>
      </View>
    )
  }
  return (
    <LinearGradient colors={colors.gradients.background}
      style={homeStyles.container}
    >
      {/* <StatusBar barStyle={colors.statusBarStyle}/> */}
      <SafeAreaView
        style={homeStyles.safeArea}
      >
        <Header />
        <TodoInput handleAdd ={handleAddTodo} updateCLickedTodo = {updateCLickedTodo} setNewTodo = {setNewTodo} newTodo = {newTodo} isEditing = {isEditing}/>

        <FlatList
          data={todos}
          renderItem={renderTodoItem}
          keyExtractor={(item) => item._id}
          style={homeStyles.todoList}
          contentContainerStyle={homeStyles.todoListContent}
          ListEmptyComponent={<EmptyState />}
        />




      </SafeAreaView>
    </LinearGradient>

  );
}


