import { api } from '@/convex/_generated/api'
import useTheme from '@/hooks/useTheme'
import { createHomeStyles } from '@/styles/home.styles'
import { Ionicons } from '@expo/vector-icons'
import { useQuery } from 'convex/react'
import { LinearGradient } from 'expo-linear-gradient'
import React from 'react'
import { Text, View } from 'react-native'

const Header = () => {
    const {colors} = useTheme()
    const homeStyles = createHomeStyles(colors)
    const todos = useQuery(api.todo.getTodos);
    let completedTodos = todos ? todos?.filter(todo => todo.isComplete ).length : 0;
    let totalCount = todos ? todos?.length : 0;
    let percentage = totalCount > 0  ? (completedTodos / totalCount) * 100
            : 0

   

  return (
    <View style = {homeStyles.header}>

      <View style={homeStyles.titleContainer}>
        <LinearGradient colors={colors.gradients.primary} style={homeStyles.iconContainer}>
            <Ionicons name='flash-outline' size={28} color='#fff'/>
        </LinearGradient>
        <View style ={homeStyles.titleTextContainer}>
            <Text style = {homeStyles.title} >
                Today&apos;s Tasks
            </Text>
            <Text style = {homeStyles.subtitle}>
                {completedTodos} of {totalCount} completed
            </Text>
        </View>
      </View>
     
            <View style = { homeStyles.progressContainer}>
                <View style={homeStyles.progressBarContainer}>
                    <View style={homeStyles.progressBar}>
                        <LinearGradient
                        colors={colors.gradients.success}
                        style={[homeStyles.progressFill , {width : `${percentage}%`}]}
                        />
                    </View>
                    <View>
                        <Text style={homeStyles.progressText}>
                            {Math.round(percentage)}%
                        </Text>
                    </View>
                </View>
                
            </View>
     
    </View>
  )
}

export default Header
