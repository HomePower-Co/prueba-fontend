"use client";

import React, { useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Animated,
  Linking,
  TouchableOpacity,
  Alert,
} from "react-native";
import { type RouteProp, useRoute } from "@react-navigation/native";
import { useDispatch, useSelector } from "react-redux";
import type { RootStackParamList } from "../navigation/AppNavigator";
import {
  fetchUserById,
  selectCurrentUser,
  selectStatus,
  selectError,
} from "../store/usersSlice";
import type { AppDispatch } from "../store";
import ErrorDisplay from "../components/ErrorDisplay";
import { useTheme } from "../context/ThemeContext";
import {
  Mail,
  Phone,
  MapPin,
  Briefcase,
  Globe,
  ChevronLeft,
} from "react-native-feather";
import UserAvatar from "../components/UserAvatar";
import { useNavigation } from "@react-navigation/native";

type UserDetailScreenRouteProp = RouteProp<RootStackParamList, "UserDetail">;

const UserDetailScreen = () => {
  const route = useRoute<UserDetailScreenRouteProp>();
  const { userId } = route.params;
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector(selectCurrentUser);
  const status = useSelector(selectStatus);
  const error = useSelector(selectError);
  const { theme } = useTheme();
  const navigation = useNavigation();

  const fadeAnim = React.useRef(new Animated.Value(0)).current;
  const slideAnim = React.useRef(new Animated.Value(50)).current;

  useEffect(() => {
    dispatch(fetchUserById(userId));
  }, [dispatch, userId]);

  useEffect(() => {
    if (user) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 800,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [user, fadeAnim, slideAnim]);

  const openMap = () => {
    if (user?.address) {
      const { geo } = user.address;
      const url = `https://www.google.com/maps/search/?api=1&query=${geo.lat},${geo.lng}`;
      Linking.openURL(url).catch((err) => {
        Alert.alert("Error", "Couldn't open map");
      });
    }
  };

  const openWebsite = () => {
    if (user?.website) {
      Linking.openURL(`https://${user.website}`).catch((err) => {
        Alert.alert("Error", "Couldn't open website");
      });
    }
  };

  const openEmail = () => {
    if (user?.email) {
      Linking.openURL(`mailto:${user.email}`).catch((err) => {
        Alert.alert("Error", "Couldn't open email");
      });
    }
  };

  const openPhone = () => {
    if (user?.phone) {
      Linking.openURL(`tel:${user.phone}`).catch((err) => {
        Alert.alert("Error", "Couldn't open phone");
      });
    }
  };

  if (status === "loading") {
    return (
      <View
        style={[styles.centered, { backgroundColor: theme.colors.background }]}
      >
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={[styles.loadingText, { color: theme.colors.text }]}>
          Loading user details...
        </Text>
      </View>
    );
  }

  if (status === "failed") {
    return (
      <ErrorDisplay
        error={error}
        onRetry={() => dispatch(fetchUserById(userId))}
      />
    );
  }

  if (!user) {
    return (
      <View
        style={[styles.centered, { backgroundColor: theme.colors.background }]}
      >
        <Text style={[styles.errorText, { color: theme.colors.text }]}>
          User not found
        </Text>
        <TouchableOpacity
          style={[
            styles.retryButton,
            { backgroundColor: theme.colors.primary },
          ]}
          onPress={() => dispatch(fetchUserById(userId))}
        >
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.contentContainer}
    >
      <Animated.View
        style={[
          styles.profileHeader,
          {
            backgroundColor: theme.colors.card,
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
            elevation: 1,
          },
        ]}
      >
        <TouchableOpacity
          style={[styles.backButton, { backgroundColor: theme.colors.primary }]}
          onPress={() => navigation.goBack()} // Regresa a la pantalla anterior
        >
          <ChevronLeft
            stroke={theme.colors.buttonText}
            width={20}
            height={20}
          />
        </TouchableOpacity>
        <UserAvatar user={user} size={100} />
        <Text style={[styles.name, { color: theme.colors.text }]}>
          {user.name}
        </Text>
        <Text style={[styles.username, { color: theme.colors.text + "80" }]}>
          @{user.username}
        </Text>
      </Animated.View>

      <Animated.View
        style={[
          styles.card,
          {
            backgroundColor: theme.colors.card,
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
            elevation: 1,
          },
        ]}
      >
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Contact Information
        </Text>

        <TouchableOpacity style={styles.infoRow} onPress={openEmail}>
          <Mail stroke={theme.colors.primary} width={20} height={20} />
          <Text style={[styles.infoText, { color: theme.colors.text }]}>
            {user.email}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.infoRow} onPress={openPhone}>
          <Phone stroke={theme.colors.primary} width={20} height={20} />
          <Text style={[styles.infoText, { color: theme.colors.text }]}>
            {user.phone}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.infoRow} onPress={openWebsite}>
          <Globe stroke={theme.colors.primary} width={20} height={20} />
          <Text style={[styles.infoText, { color: theme.colors.text }]}>
            {user.website}
          </Text>
        </TouchableOpacity>
      </Animated.View>

      <Animated.View
        style={[
          styles.card,
          {
            backgroundColor: theme.colors.card,
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
            elevation: 1,
          },
        ]}
      >
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Address
        </Text>
        <TouchableOpacity style={styles.infoRow} onPress={openMap}>
          <MapPin stroke={theme.colors.primary} width={20} height={20} />
          <View>
            <Text style={[styles.infoText, { color: theme.colors.text }]}>
              {user.address.street}, {user.address.suite}
            </Text>
            <Text style={[styles.infoText, { color: theme.colors.text }]}>
              {user.address.city}, {user.address.zipcode}
            </Text>
          </View>
        </TouchableOpacity>
      </Animated.View>

      <Animated.View
        style={[
          styles.card,
          {
            backgroundColor: theme.colors.card,
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
            elevation: 1,
          },
        ]}
      >
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Company
        </Text>
        <View style={styles.infoRow}>
          <Briefcase stroke={theme.colors.primary} width={20} height={20} />
          <View>
            <Text style={[styles.infoText, { color: theme.colors.text }]}>
              {user.company.name}
            </Text>
            <Text
              style={[styles.infoSubText, { color: theme.colors.text + "80" }]}
            >
              {user.company.catchPhrase}
            </Text>
            <Text
              style={[styles.infoSubText, { color: theme.colors.text + "80" }]}
            >
              {user.company.bs}
            </Text>
          </View>
        </View>
      </Animated.View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
    gap: 16,
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  profileHeader: {
    alignItems: "center",
    padding: 24,
    borderRadius: 16,
    gap: 8,
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 12,
  },
  username: {
    fontSize: 16,
  },
  card: {
    padding: 16,
    borderRadius: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 12,
    gap: 12,
  },
  infoText: {
    fontSize: 16,
    flex: 1,
  },
  infoSubText: {
    fontSize: 14,
    marginTop: 4,
    flex: 1,
  },
  errorText: {
    fontSize: 18,
    fontWeight: "500",
    marginBottom: 16,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
  },
  retryButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginTop: 16,
  },
  retryText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
  backButton: {
    position: "absolute",
    left: 20,
    top: 20,
    padding: 15,
    borderRadius: 8,
    marginBottom: 16,
  },
});

export default UserDetailScreen;
