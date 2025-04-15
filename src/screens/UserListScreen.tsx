"use client";

import { useEffect, useState } from "react";
import {
  View,
  FlatList,
  ActivityIndicator,
  TextInput,
  StyleSheet,
  Text,
  TouchableOpacity,
  RefreshControl,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useDispatch, useSelector } from "react-redux";
import type { RootStackParamList } from "../navigation/AppNavigator";
import {
  fetchUsers,
  selectUsers,
  selectStatus,
  selectError,
  clearCurrentUser,
} from "../store/usersSlice";
import UserCard from "../components/UserCard";
import type { User } from "../types/User";
import type { AppDispatch } from "../store";
import ErrorDisplay from "../components/ErrorDisplay";
import { useTheme } from "../context/ThemeContext";
import { Search, Moon, Sun } from "react-native-feather";

type UserListScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "UserList"
>;

const USERS_PER_PAGE = 5; // Changed from 5 to match the requirement

const UserListScreen = () => {
  const navigation = useNavigation<UserListScreenNavigationProp>();
  const dispatch = useDispatch<AppDispatch>();
  const users = useSelector(selectUsers);
  const status = useSelector(selectStatus);
  const error = useSelector(selectError);
  const [searchQuery, setSearchQuery] = useState("");
  const [displayedUsers, setDisplayedUsers] = useState<User[]>([]);
  const [page, setPage] = useState(1);
  const { theme, toggleTheme, isDark } = useTheme();

  useEffect(() => {
    console.log("UserListScreen mounted, fetching users");
    dispatch(fetchUsers());

    // Clear current user when returning to list
    dispatch(clearCurrentUser());
  }, [dispatch]);

  useEffect(() => {
    if (users.length > 0) {
      console.log(`Filtering and paginating ${users.length} users`);
      filterAndPaginateUsers();
    }
  }, [users, searchQuery, page]);

  const filterAndPaginateUsers = () => {
    const filtered = users.filter(
      (user) =>
        user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(searchQuery.toLowerCase())
    );

    setDisplayedUsers(filtered.slice(0, page * USERS_PER_PAGE));
  };

  const loadMoreUsers = () => {
    if (displayedUsers.length < filterUsers().length) {
      console.log(
        `Loading more users. Current page: ${page}, loading page ${page + 1}`
      );
      setPage((prevPage) => prevPage + 1);
    }
  };

  const filterUsers = () => {
    return users.filter(
      (user) =>
        user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  const handleRefresh = () => {
    dispatch(fetchUsers());
    setPage(1);
  };

  const handleUserPress = (userId: number) => {
    console.log(`Navigating to user details for ID: ${userId}`);
    // Clear current user before navigating
    dispatch(clearCurrentUser());
    navigation.navigate("UserDetail", { userId });
  };

  const renderFooter = () => {
    // If we're loading more users (not initial load)
    if (status === "loading" && page > 1) {
      return (
        <View style={styles.footerLoader}>
          <ActivityIndicator size="small" color={theme.colors.primary} />
        </View>
      );
    }

    // If there are more users to load
    if (displayedUsers.length < filterUsers().length) {
      return (
        <TouchableOpacity
          style={[
            styles.loadMoreButton,
            { backgroundColor: theme.colors.primary },
          ]}
          onPress={loadMoreUsers}
        >
          <Text style={[styles.loadMoreText, { color: "#FFFFFF" }]}>
            Load More ({filterUsers().length - displayedUsers.length} remaining)
          </Text>
        </TouchableOpacity>
      );
    }

    // If we've loaded all users
    if (displayedUsers.length > 0) {
      return (
        <View style={styles.endOfListContainer}>
          <Text
            style={[styles.endOfListText, { color: theme.colors.text + "80" }]}
          >
            End of user list
          </Text>
        </View>
      );
    }

    return null;
  };

  if (status === "loading" && page === 1 && users.length === 0) {
    return (
      <View
        style={[styles.centered, { backgroundColor: theme.colors.background }]}
      >
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={[styles.loadingText, { color: theme.colors.text }]}>
          Loading users...
        </Text>
      </View>
    );
  }

  if (status === "failed" && users.length === 0) {
    return (
      <ErrorDisplay error={error} onRetry={() => dispatch(fetchUsers())} />
    );
  }

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <View style={styles.header}>
        <View
          style={[
            styles.searchContainer,
            { backgroundColor: theme.colors.card },
          ]}
        >
          <Search stroke={theme.colors.text} width={20} height={20} />
          <TextInput
            style={[styles.searchInput, { color: theme.colors.text }]}
            placeholder="Search by name or email..."
            placeholderTextColor={theme.colors.text + "80"}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        <TouchableOpacity onPress={toggleTheme} style={styles.themeToggle}>
          {isDark ? (
            <Sun stroke={theme.colors.text} width={24} height={24} />
          ) : (
            <Moon stroke={theme.colors.text} width={24} height={24} />
          )}
        </TouchableOpacity>
      </View>

      {displayedUsers.length === 0 && searchQuery ? (
        <View style={styles.noResults}>
          <Text style={[styles.noResultsText, { color: theme.colors.text }]}>
            No users found matching "{searchQuery}"
          </Text>
        </View>
      ) : (
        <FlatList
          data={displayedUsers}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <UserCard user={item} onPress={() => handleUserPress(item.id)} />
          )}
          contentContainerStyle={styles.list}
          ListFooterComponent={renderFooter}
          refreshControl={
            <RefreshControl
              refreshing={status === "loading" && page === 1}
              onRefresh={handleRefresh}
              colors={[theme.colors.primary]}
              tintColor={theme.colors.primary}
            />
          }
          onEndReached={() => {
            // Only trigger loadMoreUsers when we're not already loading and there are more to load
            if (
              status !== "loading" &&
              displayedUsers.length < filterUsers().length
            ) {
              loadMoreUsers();
            }
          }}
          onEndReachedThreshold={0.3} // Trigger when user is 30% from the end
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  list: {
    padding: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    gap: 10,
  },
  searchContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 16,
  },
  themeToggle: {
    padding: 8,
  },
  footerLoader: {
    paddingVertical: 20,
    alignItems: "center",
  },
  loadMoreButton: {
    marginVertical: 16,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  loadMoreText: {
    fontWeight: "600",
    fontSize: 16,
  },
  endOfListContainer: {
    paddingVertical: 20,
    alignItems: "center",
  },
  endOfListText: {
    fontSize: 14,
  },
  noResults: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  noResultsText: {
    fontSize: 16,
    textAlign: "center",
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
  },
});

export default UserListScreen;
