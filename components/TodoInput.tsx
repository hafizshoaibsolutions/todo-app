import { View, Text, TextInput, Touchable, TouchableOpacity, Alert } from 'react-native'
import React,{useState} from 'react'
import { useMutation } from 'convex/react'
import { api } from '../convex/_generated/api'
import useTheme from '@/hooks/useTheme'

import { createHomeStyles } from '@/assets/styles/home.styles'
import { LinearGradient } from 'expo-linear-gradient'
import { Ionicons } from '@expo/vector-icons'

const TodoInput = () => {
    const {colors} = useTheme()

    const homeStyles = createHomeStyles(colors)

    const [newtodo, setNewTodo] = useState('')

    const addTodo = useMutation(api.todos.addTodos)


    const handleAddTodo = async () => {
        if(newtodo.trim()){
            try {
                await addTodo({text: newtodo.trim()})
                setNewTodo("")
             }  catch(error){
                 console.log("Error adding todo:", error)
                 Alert.alert("Error","Failed to add todo. Please try again.")
            }
        }
    }



    

  return (
    <View style={homeStyles.inputSection}>
      <View style={homeStyles.inputWrapper}>
        <TextInput
          style={homeStyles.input}
          placeholder="What needs to be done?"
          value={newtodo}
          onChangeText={setNewTodo}
          onSubmitEditing={handleAddTodo}
          multiline
          placeholderTextColor={colors.textMuted}
         />
         <TouchableOpacity onPress={handleAddTodo} activeOpacity={0.8} 
          disabled={!newtodo.trim()}>
          <LinearGradient colors={newtodo.trim() ? colors.gradients.primary : colors.gradients.muted}
          style={[homeStyles.addButton, !newtodo.trim() && homeStyles.addButtonDisabled]}>
             <Ionicons name="add" size={24} color="#ffffff"  />
          </LinearGradient>
         </TouchableOpacity>
      </View>
    </View>
  )
}

export default TodoInput