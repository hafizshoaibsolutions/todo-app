// import { useState } from "react";
// import useTheme, { ColorScheme } from "@/hooks/useTheme";
// import { useMutation, useQuery } from "convex/react";
// import { api } from "../../convex/_generated/api";
// import { Link } from "expo-router";
// import { Alert, FlatList, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View  } from "react-native";
// import { createHomeStyles } from "@/assets/styles/home.styles";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { LinearGradient } from 'expo-linear-gradient';
// import Header from "@/components/Header";
// import TodoInput from "@/components/TodoInput";
// import LoadingSpinner from "@/components/LoadingSpinner";
// import { Doc, Id } from "@/convex/_generated/dataModel";
// import { Ionicons } from "@expo/vector-icons";
// import EmptyState from "@/components/EmptyState";



// type Todo = Doc<"todos">;


// export default function Index() {
//   const {toggleDarkMode, colors} = useTheme()

//   const [editingId, setEditingId] = useState<Id<"todos"> | null>(null);
//   const [editText, setEditText] = useState("");

//   const homeStyles = createHomeStyles(colors);

//   const toggleTodo = useMutation(api.todos.toggleTodo)


//   const todos = useQuery(api.todos.getTodos)
//   const deleteTodo = useMutation(api.todos.deleteTodo)
//   const updateTodo = useMutation(api.todos.updateTodo)

//   const isLoading = todos === undefined;

//   if(isLoading) return <LoadingSpinner />

//   const handleToggleTodo = async(id:Id<"todos">) => {
//     try {
       
//       await toggleTodo({id})
//     } catch (error) {

//       console.log("Error toggling todo:", error)
//       Alert.alert("Error","Failed to update todo. Please try again.")
      
//     }
//   }

  

//   const handleDeleteTodo = async(id:Id<"todos">) => {
//     try {
      
//          Alert.alert("Delete Todo","Are you sure you want to delete this todo?",[
//           {text:"Cancel", style:"cancel"},
//           {text:"Delete", style:"destructive", onPress: async()=>{
//             await deleteTodo({id})
//           }}

//          ])

//     } catch (error) {
//       console.log("Error deleting todo:", error)
//       Alert.alert("Error","Failed to delete todo. Please try again.")
//     }
//   }

//   const handleEditTodo = (todo:Todo) => {
//      setEditText(todo.text);
//      setEditingId(todo._id);
//   }

//   const handleSaveEdit = async() => {
//      if(editingId){
//         try {
        
//           await updateTodo({id:editingId, text: editText});
//           setEditingId(null);
//           setEditText(""); 
//         } catch (error) {
//           console.log("Error updating todo:", error)
//           Alert.alert("Error","Failed to update todo. Please try again.")
          
//         }
//      }
//   }


//   const handleCancelEdit = () => {
//     setEditingId(null);
//     setEditText("");
//   }



  
//  const renderTodoItem = ({item}: {item: Todo}) => {
//    const isEditing = editingId === item._id;
//     return (
//        <View style={homeStyles.todoItemWrapper}>
//           <LinearGradient colors={colors.gradients.surface}
//            style={homeStyles.todoItem}
//            start={{x:0,y:0}}
//            end={{x:1,y:1}}>
//              <TouchableOpacity style={homeStyles.checkbox}
//               activeOpacity={0.7}
//               onPress={()=>handleToggleTodo(item._id) } >
//                 <LinearGradient colors={item.isCompleted ? colors.gradients.success:
//                   colors.gradients.muted}
//                   style={[homeStyles.checkboxInner,{
//                     borderColor: item.isCompleted ? "transparent" : colors.border
//                   }]}
//                 > 
//                {item.isCompleted && <Ionicons name="checkmark" size={18} color="#fff" />}

//                 </LinearGradient>        
//              </TouchableOpacity>

//           {  
//               isEditing ? (
//               <View style={homeStyles.editContainer}>
//                 <TextInput
//                  style={homeStyles.editInput}
//                  value={editText}
//                  onChangeText={setEditText}
//                  autoFocus
//                  multiline
//                  placeholder="Edit your todo..."
//                  placeholderTextColor={colors.textMuted}
//                  />
//                 <View style={homeStyles.editButtons}>
//                   <TouchableOpacity onPress={handleSaveEdit}  activeOpacity={0.8}>
//                     <LinearGradient colors={colors.gradients.success} style={homeStyles.editButton}>
//                       <Ionicons name="checkmark" size={16} color="#fff" />
//                       <Text style={homeStyles.editButtonText}>Save</Text>
//                     </LinearGradient>
//                   </TouchableOpacity>
//                   <TouchableOpacity onPress={handleCancelEdit} activeOpacity={0.8}>
//                     <LinearGradient colors={colors.gradients.muted} style={homeStyles.editButton}>
//                       <Ionicons name="close" size={16} color="#fff" />
//                       <Text style={homeStyles.editButtonText}>Cancel</Text>
//                     </LinearGradient>
//                   </TouchableOpacity>
//                 </View>

//               </View>
//             ) :
//             (
//              <View style={homeStyles.todoTextContainer}>
//                <Text style={[homeStyles.todoText, item.isCompleted && {
//                   textDecorationLine: 'line-through',
//                   color: colors.textMuted,
//                   opacity:0.6
//                }]}>
//                  {item.text}
//                </Text>
//                <View style={homeStyles.todoActions}> 
//                   <TouchableOpacity onPress={()=>handleEditTodo(item)} activeOpacity={0.8} >
//                      <LinearGradient colors={colors.gradients.warning} style={homeStyles.actionButton}>
//                         <Ionicons name="pencil" size={14} color="#fff" />
//                      </LinearGradient>
//                   </TouchableOpacity>
//                     <TouchableOpacity onPress={()=>handleDeleteTodo(item._id)} activeOpacity={0.8}>
//                      <LinearGradient colors={colors.gradients.danger} style={homeStyles.actionButton}>
//                         <Ionicons name="trash" size={14} color="#fff" />
//                      </LinearGradient>
//                   </TouchableOpacity>
//                </View>
//              </View>
//             )

//           }
             

//           </LinearGradient>
           
//        </View>
//     )
//  }

//   return (
//    <LinearGradient colors={colors.gradients.background} style={homeStyles.container}>
//       <StatusBar barStyle={colors.statusBarStyle} />
//       <SafeAreaView style={homeStyles.safeArea}>
//         <Header />
//         <TodoInput />
//         <FlatList 
//           data={todos}
//           renderItem={renderTodoItem}
//           keyExtractor={(item)=>item._id}
//           style={homeStyles.todoList}
//           contentContainerStyle={homeStyles.todoListContent}
//           ListEmptyComponent={<EmptyState/>}
//         />

//       </SafeAreaView>
//    </LinearGradient>
    
//   );
// }

import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import React , {useState} from 'react'



const index = () => {
  const [input,setInput] = useState("")
  const [result,setResult] = useState("")

  const handlePress = (value) => {
    console.log(value)
      if(value === "C" ){
        setInput("")
        setResult("")
      }
      else if (value === "="){
        try {
          setResult(eval(input).toString())
          
        } catch (error) {
          setResult("error")
        }
      }
      else {
        console.log(value,input)
        setInput(input + value)

      }
  }

  const buttons = [
    ["7","8","9","/"],
    ["4","5","6","*"],
    ["1","2","3","-"],
    ["0",".","C","+"],
    ["="]
  ]
  
  return (
    <View style={styles.container}>
      <View style={styles.display}>
         <Text style={styles.input}>{input}</Text>
         <Text style={styles.result}>{result}</Text>
      </View>
      <View style={styles.buttons}>
          {buttons.map((row,i)=>(
            <View key={i} style={styles.row}>
              {row.map((btn)=>(
                <TouchableOpacity key={btn} style={styles.button}
                onPress={()=>handlePress(btn)}>
                  <Text style={styles.buttonText}>{btn}</Text>
                </TouchableOpacity>
              ))}
            </View>
          ))}
      </View>
      
    </View>
  )
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    justifyContent:"flex-end",
    backgroundColor:"#222",
    
  },
  display:{
   backgroundColor:"#000",
   padding:20
  },

  input:{
    fontSize:36,
    color:"#fff",
    textAlign:"right"
  },
  buttons:{
    padding:10
  },
  row:{
    flexDirection:"row",
    justifyContent:"space-between",
    marginBottom:10
  },
  button:{
    backgroundColor:"#333",
    flex:1,
    margin:5,
    padding:20,
    alignItems:"center",
    borderRadius:10
  },
  buttonText:{
    color:"#fff",
    fontSize:24
  },
  result:{
     fontSize:28,
     color:"#999",
     textAlign:"right",
     marginTop:10
  }



})

export default index

