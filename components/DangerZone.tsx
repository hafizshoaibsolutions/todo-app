import { View, Text, Touchable, TouchableOpacity, Alert } from 'react-native'
import React from 'react'
import { LinearGradient } from 'expo-linear-gradient'
import useTheme from '@/hooks/useTheme'
import { createSettingsStyles } from '@/assets/styles/settings.styles'
import { api } from '@/convex/_generated/api'
import { useMutation } from 'convex/react'
import { Ionicons } from '@expo/vector-icons'
import { action } from '@/convex/_generated/server'

const DangerZone = () => {
    const {colors} = useTheme()
    const settingsStyles = createSettingsStyles(colors)
    const clearAllTodos = useMutation(api.todos.clearallTodos)

    const handleResetApp = async ()=>{
      Alert.alert(
        "Reset App",
         "⚠️ This will delete ALL your todos permanently. This action cannot be undone.",
         [
            {
                text:"Cancel" , 
                style:"cancel"
            },
            {
                text:"Delete All",
                style:"destructive",
                onPress:async()=>{
                    try {
                        const result = await clearAllTodos()
                        Alert.alert(
                            "App Reset",
                            `Successfully deleted ${result.deletedCount} todo${result.deletedCount == 1 ? "":"s"}.Your app has been reset`
                        )
                    } catch (error) {
                        console.log("Error deleting all todos",error)
                        Alert.alert("Error","Failed to reset App")
                    }
                }
            }
         ]
      )
    }
  return (
    <LinearGradient colors={colors.gradients.surface} style={settingsStyles.section}>
        <Text style={settingsStyles.sectionTitleDanger}>Danger Zone</Text>

        <TouchableOpacity
        activeOpacity={0.7}
        onPress={handleResetApp}
        style={[settingsStyles.actionButton,{borderBottomWidth:0}]}
        >
            <View style={settingsStyles.actionLeft}>
             <LinearGradient colors={colors.gradients.danger} style={settingsStyles.actionIcon} >
               <Ionicons name='trash' size={18} color={"#ffffff"} />
             </LinearGradient>
             <Text style={settingsStyles.actionTextDanger}>Reset App</Text>
            </View>
            <Ionicons name='chevron-forward' size={18} color={colors.textMuted} />
        </TouchableOpacity>

    </LinearGradient>
  )
}

export default DangerZone