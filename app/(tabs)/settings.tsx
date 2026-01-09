// import { View, Text, ScrollView } from 'react-native'
// import React from 'react'
// import { LinearGradient } from 'expo-linear-gradient'
// import useTheme from '@/hooks/useTheme'
// import { SafeAreaView } from 'react-native-safe-area-context'
// import { createSettingsStyles } from '@/assets/styles/settings.styles'
// import { Ionicons } from '@expo/vector-icons'
// import ProgressStats from '@/components/ProgressStats'
// import Prefrences from '@/components/Prefrences'
// import DangerZone from '@/components/DangerZone'

// const SettingsScreen = () => {
//   const {colors} = useTheme()
//   const settingStyles = createSettingsStyles(colors)
//   return (
//     <LinearGradient colors={colors.gradients.background} style={settingStyles.container} >
//       <SafeAreaView style={settingStyles.safeArea}>
//         <View style={settingStyles.header}>
//           <View style={settingStyles.titleContainer}>
//             <LinearGradient colors={colors.gradients.primary} style={settingStyles.iconContainer}>
//               <Ionicons name="settings" size={28} color="#fff" />
//             </LinearGradient>
//             <Text style={settingStyles.title}>Settings</Text>
//           </View>
//         </View>

//         <ScrollView 
//          style={settingStyles.scrollView}
//          contentContainerStyle={settingStyles.content}
//          showsVerticalScrollIndicator={false}
//         >
//           <ProgressStats />
//           <Prefrences />
//           <DangerZone />

//         </ScrollView>


//       </SafeAreaView>
//     </LinearGradient>
//   )
// }

// export default SettingsScreen

import { View, Text } from 'react-native'
import React from 'react'

const settings = () => {
  return (
    <View>
      <Text>settings</Text>
    </View>
  )
}

export default settings