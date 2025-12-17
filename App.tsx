/**
 * Sample React Native App with Tabs
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import {
  StatusBar,
  StyleSheet,
  useColorScheme,
  View,
  Text,
  TouchableOpacity,
  ScrollView
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AttachStep, SpotlightTourProvider, TourBox, TourStep } from 'react-native-spotlight-tour';

const Tab = createBottomTabNavigator();

// Reusable Card Component
function Card({
  title,
  description,
  onPress,
}: {
  title: string;
  description: string;
  onPress?: () => void;
}) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardDescription}>{description}</Text>
    </TouchableOpacity>
  );
}

// Reusable Button Component
function Button({ title, onPress }: { title: string; onPress?: () => void }) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
}

// Home Screen
function HomeScreen() {
  return (
    <ScrollView style={styles.screenContainer}>
      <Text style={styles.screenTitle}>Home</Text>

      <Card
        title="Welcome"
        description="Explore your app with multiple tabs and components"
      />

      <Card title="Feature 1" description="This is the first feature card" />

      <Card title="Feature 2" description="This is the second feature card" />

      <Button
        title="Learn More"
        onPress={() => console.log('Learn More pressed')}
      />
      <Button
        title="Get Started"
        onPress={() => console.log('Get Started pressed')}
      />

      <View style={styles.spacer} />
    </ScrollView>
  );
}

// Profile Screen
function ProfileScreen() {
  const tourSteps: TourStep[] = [
    {
      render: props => (
        <TourBox
          title="Profile Avatar"
          nextText="Next"
          hideBack
          {...props}
        >
          <Text>This is your profile avatar. Tap to change your profile picture.</Text>
        </TourBox>
      ),
    },
    {
      render: props => (
        <TourBox
          title="Profile Info"
          backText="Previous"
          nextText="Next"
          {...props}
        >
          <Text>Here you can see your full name and email address.</Text>
        </TourBox>
      ),
    },
    {
      render: props => (
        <TourBox
          title="Bio"
          backText="Previous"
          nextText="Next"
          {...props}
        >
          <Text>Your bio describes what you do. Keep it professional and concise!</Text>
        </TourBox>
      ),
    },
    {
      render: props => (
        <TourBox
          title="Experience"
          backText="Previous"
          nextText="Next"
          {...props}
        >
          <Text>Showcase your professional experience here.</Text>
        </TourBox>
      ),
    },
    {
      render: props => (
        <TourBox
          title="Skills"
          backText="Previous"
          nextText="Next"
          {...props}
        >
          <Text>List your key skills and expertise.</Text>
        </TourBox>
      ),
    },
    {
      render: props => (
        <TourBox
          title="Edit Profile"
          backText="Previous"
          nextText="Finish"
          {...props}
        >
          <Text>Tap this button to edit your profile information.</Text>
        </TourBox>
      ),
    },
  ];

  return (
    <SpotlightTourProvider steps={tourSteps} overlayColor="gray" overlayOpacity={0.5}>
      {({ start }) => (
        <ScrollView style={styles.screenContainer}>
          <View style={styles.tourHeaderContainer}>
            <Text style={styles.screenTitle}>Profile</Text>
            <TouchableOpacity style={styles.tourButton} onPress={start}>
              <Text style={styles.tourButtonText}>?</Text>
            </TouchableOpacity>
          </View>

          <AttachStep index={0}>
            <View style={styles.profileHeader}>
              <View style={styles.avatar} />
              <AttachStep index={1}>
                <View>
                  <Text style={styles.profileName}>John Doe</Text>
                  <Text style={styles.profileEmail}>john@example.com</Text>
                </View>
              </AttachStep>
            </View>
          </AttachStep>

          <AttachStep index={2}>
            <Card
              title="Bio"
              description="Software developer passionate about React Native"
            />
          </AttachStep>

          <AttachStep index={3}>
            <Card
              title="Experience"
              description="5+ years in mobile app development"
            />
          </AttachStep>

          <AttachStep index={4}>
            <Card title="Skills" description="React Native, TypeScript, React" />
          </AttachStep>

          <AttachStep index={5}>
            <Button
              title="Edit Profile"
              onPress={() => console.log('Edit Profile pressed')}
            />
          </AttachStep>

          <View style={styles.spacer} />
        </ScrollView>
      )}
    </SpotlightTourProvider>
  );
}

// Settings Screen
function SettingsScreen() {
  const [darkMode, setDarkMode] = React.useState(false);

  return (
    <ScrollView style={styles.screenContainer}>
      <Text style={styles.screenTitle}>Settings</Text>

      <Card
        title="Notifications"
        description="Push notifications are enabled"
        onPress={() => console.log('Notifications pressed')}
      />

      <Card
        title="Privacy"
        description="Manage your privacy settings"
        onPress={() => console.log('Privacy pressed')}
      />

      <Card
        title="About"
        description="Version 1.0.0"
        onPress={() => console.log('About pressed')}
      />

      <Button
        title={darkMode ? 'Light Mode' : 'Dark Mode'}
        onPress={() => setDarkMode(!darkMode)}
      />
      <Button title="Logout" onPress={() => console.log('Logout pressed')} />

      <View style={styles.spacer} />
    </ScrollView>
  );
}

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
      <SafeAreaProvider>
        <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
        <NavigationContainer>
          <Tab.Navigator
            screenOptions={{
              headerShown: true,
              tabBarActiveTintColor: '#007AFF',
              tabBarInactiveTintColor: '#8E8E93',
            }}
          >
            <Tab.Screen
              name="Home"
              component={HomeScreen}
              options={{
                title: 'Home',
                tabBarLabel: 'Home',
              }}
            />
            <Tab.Screen
              name="Profile"
              component={ProfileScreen}
              options={{
                title: 'Profile',
                tabBarLabel: 'Profile',
              }}
            />
            <Tab.Screen
              name="Settings"
              component={SettingsScreen}
              options={{
                title: 'Settings',
                tabBarLabel: 'Settings',
              }}
            />
          </Tab.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
    backgroundColor: '#F5F5F5',
  },
  screenTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#000',
  },
  tourHeaderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  tourButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  tourButtonText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  screenText: {
    fontSize: 16,
    textAlign: 'center',
    color: '#666',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
    color: '#007AFF',
  },
  cardDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  button: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 24,
    marginVertical: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: 24,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E8E8E8',
    marginBottom: 12,
  },
  profileName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 4,
    textAlign: 'center',
  },
  profileEmail: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  spacer: {
    height: 20,
  },
});

export default App;
