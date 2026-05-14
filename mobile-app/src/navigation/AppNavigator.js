import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../theme/ThemeProvider';
import { Icon, Icons } from '../components/Icon';
import ScreenSplash from '../screens/ScreenSplash';
import ScreenHome from '../screens/ScreenHome';
import ScreenModules from '../screens/ScreenModules';
import ScreenModuleDetail from '../screens/ScreenModuleDetail';
import ScreenLessonReader from '../screens/ScreenLessonReader';
import ScreenLessonCode from '../screens/ScreenLessonCode';
import ScreenBookmarks from '../screens/ScreenBookmarks';
import ScreenAIChat from '../screens/ScreenAIChat';
import ScreenProfile from '../screens/ScreenProfile';
import ScreenSettings from '../screens/ScreenSettings';

const RootStack = createNativeStackNavigator();
const ModulesStack = createNativeStackNavigator();
const ProfileStack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const TAB_ICONS = {
  Home: Icons.home,
  Modules: Icons.compass,
  Bookmarks: Icons.pie,
  Chat: Icons.chat,
  Profile: Icons.user
};

function ModulesStackScreen() {
  return (
    <ModulesStack.Navigator screenOptions={{ headerShown: false }}>
      <ModulesStack.Screen name="ModulesList" component={ScreenModules} />
      <ModulesStack.Screen name="ModuleDetail" component={ScreenModuleDetail} />
      <ModulesStack.Screen name="LessonReader" component={ScreenLessonReader} />
      <ModulesStack.Screen name="LessonCode" component={ScreenLessonCode} />
    </ModulesStack.Navigator>
  );
}

function ProfileStackScreen() {
  return (
    <ProfileStack.Navigator screenOptions={{ headerShown: false }}>
      <ProfileStack.Screen name="ProfileHome" component={ScreenProfile} />
      <ProfileStack.Screen name="Settings" component={ScreenSettings} />
    </ProfileStack.Navigator>
  );
}

function CustomTabBar({ state, descriptors, navigation }) {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{
        position: 'absolute',
        left: 14,
        right: 14,
        bottom: 18 + insets.bottom,
        height: 64,
        borderRadius: 32,
        backgroundColor: theme.tabBar,
        paddingHorizontal: 14,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        shadowColor: '#161311',
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 10
      }}
    >
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;
        const icon = TAB_ICONS[route.name];

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <TouchableOpacity
            key={route.key}
            onPress={onPress}
            style={{
              width: 44,
              height: 44,
              borderRadius: 22,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: isFocused ? theme.coral : 'transparent'
            }}
          >
            <Icon d={icon} size={22} color={isFocused ? '#fff' : 'rgba(255,255,255,0.45)'} />
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false
      }}
      tabBar={(props) => <CustomTabBar {...props} />}
    >
      <Tab.Screen
        name="Home"
        component={ScreenHome}
      />
      <Tab.Screen
        name="Modules"
        component={ModulesStackScreen}
      />
      <Tab.Screen
        name="Bookmarks"
        component={ScreenBookmarks}
      />
      <Tab.Screen
        name="Chat"
        component={ScreenAIChat}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileStackScreen}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <RootStack.Navigator screenOptions={{ headerShown: false }}>
      <RootStack.Screen name="Splash" component={ScreenSplash} />
      <RootStack.Screen name="MainTabs" component={MainTabs} />
    </RootStack.Navigator>
  );
}
