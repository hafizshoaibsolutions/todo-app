import { View, Text, Switch } from 'react-native'
import React ,{useState} from 'react'
import useTheme from '@/hooks/useTheme';
import { LinearGradient } from 'expo-linear-gradient';
import { createSettingsStyles } from '@/assets/styles/settings.styles';
import { Ionicons } from '@expo/vector-icons';

const Prefrences = () => {
    const [isAutoSync, setIsAutoSync] = useState(true);
    const [isNotificationsEnabled, setIsNotificationsEnabled] = useState(true);

    const {isDarkMode,toggleDarkMode,colors} = useTheme()

    const settingsStyles = createSettingsStyles(colors)



  return (
    <LinearGradient colors={colors.gradients.surface} style={settingsStyles.section}>
      <Text style={settingsStyles.sectionTitle}>Prefrences</Text>
      <View style={settingsStyles.settingItem}>
        <View style={settingsStyles.settingLeft}>
          <LinearGradient colors={colors.gradients.primary} style={settingsStyles.settingIcon}>
            <Ionicons name='moon' size={18} color="#fff" />
          </LinearGradient>
          <Text style={settingsStyles.settingText}>Dark Mode</Text>
        </View>
        <Switch 
        value={isDarkMode}
        thumbColor={"#fff"}
        onValueChange={toggleDarkMode}
        ios_backgroundColor={colors.border}
        trackColor={{false:colors.border,true:colors.primary}}

        />     
      </View>

            <View style={settingsStyles.settingItem}>
        <View style={settingsStyles.settingLeft}>
          <LinearGradient colors={colors.gradients.warning} style={settingsStyles.settingIcon}>
            <Ionicons name='notifications' size={18} color="#fff" />
          </LinearGradient>
          <Text style={settingsStyles.settingText}>Notifications</Text>
        </View>
        <Switch 
        value={isNotificationsEnabled}
        thumbColor={"#fff"}
        onValueChange={()=>setIsNotificationsEnabled(!isNotificationsEnabled)}
        ios_backgroundColor={colors.border}
        trackColor={{false:colors.border,true:colors.warning}}

        />     
      </View>


            <View style={settingsStyles.settingItem}>
        <View style={settingsStyles.settingLeft}>
          <LinearGradient colors={colors.gradients.success} style={settingsStyles.settingIcon}>
            <Ionicons name='sync' size={18} color="#fff" />
          </LinearGradient>
          <Text style={settingsStyles.settingText}>Auto Sync</Text>
        </View>
        <Switch 
        value={isAutoSync}
        thumbColor={"#fff"}
        onValueChange={()=>setIsAutoSync(!isAutoSync)}
        ios_backgroundColor={colors.border}
        trackColor={{false:colors.border,true:colors.success}}

        />     
      </View>
    </LinearGradient>
  )
}

export default Prefrences