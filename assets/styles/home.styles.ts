
import EmptyState from "@/components/EmptyState";
import { action } from "@/convex/_generated/server";
import { ColorScheme } from "@/hooks/useTheme";
import { StyleSheet } from "react-native";


export const createHomeStyles = (colors:ColorScheme) => {
    const styles = StyleSheet.create({
        container:{
            flex: 1,
        },
        safeArea:{
            flex: 1,
        },
        header:{
            paddingHorizontal: 24,
            paddingVertical: 32,
            paddingBottom:24
            
        },
        titleContainer:{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 20,
        },
        iconContainer:{
            width: 56,
            height: 56,
            borderRadius: 16,
            justifyContent: 'center',
            alignItems: 'center',
            marginRight: 16,
        },
        titleTextContainer:{
           flex:1,
        //    backgroundColor:'red'
        },
        title:{
           fontSize: 32,
           fontWeight: '700',
           letterSpacing: -1,
           marginBottom: 4,
           color: colors.text,
        },
        subtitle:{
            fontSize: 17,
            fontWeight: '500',
            color: colors.textMuted,
        },
        progressContainer:{
            marginTop: 8,
            // backgroundColor:"red"
        },
        progressBarContainer:{
            flexDirection: 'row',
            alignItems: 'center',
            gap:16
        },
        progressBar:{
           flex:1,
           height: 12,
           borderRadius: 6,
           overflow: 'hidden',
           backgroundColor:colors.border
        },
        progressFill:{
            height: '100%',
            borderRadius: 6,
        },
        progressText:{
            fontSize: 16,
            fontWeight: '700',
            minWidth:40,
            textAlign: 'right',
            color: colors.success
        },
        inputSection:{
            paddingHorizontal: 24,
            marginBottom:12,
        },
        inputWrapper:{
            flexDirection: 'row',
            alignItems: 'flex-end',
            gap:16,
        },
        input:{
            flex:1,
            borderWidth: 2,
            borderRadius: 20,
            paddingHorizontal: 20,
            paddingVertical: 16,
            fontSize: 17,
            maxHeight: 120,
            fontWeight: '500',      
            backgroundColor: colors.backgrounds.input,
            color:colors.text,
            borderColor:colors.border,
        },
        addButton:{
            width: 56,
            height: 56,
            borderRadius: 28,
            justifyContent: 'center',
            alignItems: 'center',
        },
        addButtonDisabled:{
            opacity: 0.5,
        },
        loadingContainer:{
            flex:1,
            justifyContent: 'center',
            alignItems: 'center',
        },
        loadingText:{
            marginTop: 20,
            fontSize: 18,
            fontWeight: '500',
            color: colors.text,
        },
        todoList:{
            flex:1,
        },
        todoListContent:{
            paddingHorizontal: 24,
            paddingBottom: 100
        },
        todoItemWrapper:{
            marginVertical:12
        },
        todoItem:{
           flexDirection:'row',
           padding:20,
           borderRadius:20,

           shadowColor: "#000",
           shadowOffset: { width: 0, height: 4 },

           shadowOpacity:0.1,
           shadowRadius:8,
           elevation:8,
        },
        checkbox:{
           marginRight:16,
           marginTop:2
        },
        checkboxInner:{
            width:32,
            height:32,
            borderRadius:16,
            borderWidth:2,
            justifyContent: 'center',
            alignItems: 'center'
        },
        todoText:{
            fontSize:17,
            lineHeight:24,
            fontWeight: '500',
            marginBottom:16,
            color: colors.text
        },
        todoTextContainer:{
            flex:1,
        },
        todoActions:{
            flexDirection: 'row',
            gap:12
        },
        actionButton:{
            width:40,
            height:40,
            borderRadius:20,
            justifyContent: 'center',
            alignItems: 'center',
        },
        editContainer:{
            flex:1
        },
        editInput:{
            borderWidth: 2,
            borderRadius: 16,
            paddingHorizontal: 16,
            paddingVertical: 12,
            fontSize: 17,
            fontWeight: '500',
            backgroundColor: colors.backgrounds.editInput,
            color: colors.text,
            borderColor: colors.primary,
            marginBottom: 16,
        },
        editButtons:{
            flexDirection: 'row',
            gap: 12,
        },
        editButton:{
            flexDirection: 'row',
            gap: 8,
            alignItems: 'center',
            paddingHorizontal: 16,
            paddingVertical: 10,
            borderRadius: 12,
        },
        editButtonText:{
            fontSize: 14,
            fontWeight: '600',
            color: '#fff',
        },
        emptyContainer:{
            alignItems: 'center',
            justifyContent: 'center',
            paddingVertical: 80,
        },
        emptyIconContainer:{
            width: 120,
            height: 120,
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: 60,
            marginBottom:24
        },
        emptyText:{
            fontSize: 24,
            fontWeight: '700',
            marginBottom: 8,
            color: colors.text,

        },
        emptySubText:{
            fontSize: 17,
            textAlign: 'center',
            paddingHorizontal: 40,
            lineHeight: 24,
            color: colors.textMuted,

        }

    })
    return styles
}