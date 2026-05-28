import { Tabs } from "expo-router";
import Ionicons from '@expo/vector-icons/Ionicons';

export default function TabsLayout() {
    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: '#8b4fff',
                tabBarInactiveTintColor: '#aaa',
                tabBarStyle: {
                    height: 70,
                    paddingTop: 8,
                    backgroundColor: '#fff',
                },
                tabBarLabelStyle: {
                    fontSize: 11,
                },
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    headerShown: false,
                    title: "Home",
                    tabBarIcon: ({ size, color, focused }) => (
                        <Ionicons color={color} size={size} name={focused ? 'home' : 'home-outline'} />
                    ),
                }}
            />
            <Tabs.Screen
                name="feed"
                options={{
                    headerShown: false,
                    title: "Feed",
                    tabBarIcon: ({ size, color, focused }) => (
                        <Ionicons color={color} size={size} name={focused ? 'cellular' : 'cellular-outline'} />
                    ),
                }}
            />
            <Tabs.Screen
                name="cart"
                options={{
                    headerShown: false,
                    title: "Cart",
                    tabBarIcon: ({ size, color, focused }) => (
                        <Ionicons color={color} size={size} name={focused ? 'bag' : 'bag-outline'} />
                    ),
                    tabBarBadge: 3,
                    tabBarBadgeStyle: { backgroundColor: '#8b4fff', color: '#fff', fontSize: 10 },
                }}
            />
            <Tabs.Screen
                name="about"
                options={{
                    headerShown: false,
                    title: "About",
                    tabBarIcon: ({ size, color, focused }) => (
                        <Ionicons color={color} size={size} name={focused ? 'chatbubble' : 'chatbubble-outline'} />
                    ),
                }}
            />
            <Tabs.Screen
                name="profile"
                options={{
                    headerShown: false,
                    title: "User",
                    tabBarIcon: ({ size, color, focused }) => (
                        <Ionicons color={color} size={size} name={focused ? 'person' : 'person-outline'} />
                    ),
                }}
            />
        </Tabs>
    );
}