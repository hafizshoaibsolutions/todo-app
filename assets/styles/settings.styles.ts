import { action } from "@/convex/_generated/server";
import { ColorScheme } from "@/hooks/useTheme";
import { StyleSheet } from "react-native";

export const createSettingsStyles = (colors:ColorScheme) => {
    const styles = StyleSheet.create({
        safeArea:{
            flex:1,
        },
        container:{
            flex:1
        },
        header:{
            paddingHorizontal:24,
            paddingVertical:32,
            paddingBottom:24
        },
        titleContainer:{
            flexDirection: 'row',
            alignItems: 'center',
        },
        iconContainer:{
            width:56,
            height:56,
            borderRadius:16,
            justifyContent: 'center',
            alignItems: 'center',
            marginRight:16,

        },
        title:{
            fontSize:32,
            fontWeight:'700',
            letterSpacing:-1,
            color: colors.text,
        },
        scrollView:{
            flex:1,
        },
        content:{
            paddingHorizontal:20,
            gap:20,
            paddingBottom:120,
        },
        section:{
            padding:24,
            borderRadius:20,
            shadowColor: "#000",
            shadowOffset: {
                width: 0,
                height: 4,
            },
            shadowOpacity: 0.1,
            shadowRadius: 8,
            elevation:8,
        },
        sectionTitle:{
            fontSize:20,
            fontWeight:'700',
            marginBottom:20,
            letterSpacing:-0.5,
            color: colors.text,
        },
        statsContainer:{

            gap:16,
        },
        statCard:{
            flexDirection:'row',
            alignItems:'center',
            padding:20,
            borderRadius:16,
            borderLeftWidth:4,
        },
        statIconContainer:{
           marginRight:16,
        },
        statIcon:{
            width:40,
            height:40,
            borderRadius:20,
            justifyContent:'center',
            alignItems:'center',

        },
        statNumber:{
            fontSize:28,
            fontWeight:'800',
            color: colors.text,
        },
        statLabel:{
            fontSize:14,
            color: colors.textMuted,
            fontWeight:'600',
            marginTop:2,

        },
        settingItem:{
            flexDirection:"row",
            paddingVertical:20,
            borderBottomColor:colors.border,
            borderBottomWidth:1,
            justifyContent:"space-between",
            alignItems:"center"

        },
        settingLeft:{
            flexDirection:"row",
            alignItems:"center",
            flex:1
        },
        settingIcon:{
            width:36,
            height:36,
            alignItems:"center",
            justifyContent:"center",
            borderRadius:8,
            marginRight:16
        },
        settingText:{
            fontSize:17,
            fontWeight:"600",
            color:colors.text
        },
        sectionTitleDanger:{
           fontSize:20,
           color:colors.danger,
           marginBottom:20,
           letterSpacing:-0.5,
           fontWeight:"700"
        },
        actionIcon:{
            width:36,
            height:36,
            borderRadius:8,
            justifyContent:"center",
            alignItems:"center",
            marginRight:16

        },
        actionButton:{
            flexDirection:"row",
            justifyContent:"space-between",
            alignItems:"center",
            paddingVertical:20,
            borderBottomWidth:1,
            borderBottomColor:colors.border

        },
        actionLeft:{
            flexDirection:"row",
            alignItems:"center",
            flex:1
        },
        actionTextDanger:{
            fontSize:17,
            fontWeight:"600",
            color:colors.danger
        }

    })
    return styles
}