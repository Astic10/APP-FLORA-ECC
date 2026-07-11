import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Tabs } from 'expo-router';

import { Fonts, Palette } from '@/constants/theme';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Palette.primary,
        tabBarInactiveTintColor: Palette.onSurfaceVariant,
        tabBarStyle: {
          height: 80,
          paddingTop: 8,
          paddingBottom: 20,
          backgroundColor: 'rgba(244,250,255,0.92)',
          borderTopWidth: 1,
          borderTopColor: 'rgba(191,202,186,0.3)',
        },
        tabBarLabelStyle: {
          fontFamily: Fonts.sansSemiBold,
          fontSize: 10.5,
          letterSpacing: 0.6,
          textTransform: 'uppercase',
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Inicio',
          tabBarIcon: ({ color, focused }) => (
            <MaterialIcons name={focused ? 'home' : 'home'} size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="especies"
        options={{
          title: 'Especies',
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons name="sprout-outline" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="blog"
        options={{
          title: 'Blog',
          tabBarIcon: ({ color }) => <MaterialIcons name="article" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="web"
        options={{
          title: 'Web',
          tabBarIcon: ({ color }) => <MaterialIcons name="public" size={24} color={color} />,
        }}
      />
    </Tabs>
  );
}
