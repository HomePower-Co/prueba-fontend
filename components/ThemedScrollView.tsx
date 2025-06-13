import React from "react";
import { ScrollView, ScrollViewProps, StyleSheet } from "react-native";


export const ThemedScrollView: React.FC<ScrollViewProps> = ({
  children,
  ...props
}) => {
  return (
    <ScrollView contentContainerStyle={styles.scrollContainer} {...props}>
      {children}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    paddingTop: 32, // Espacio superior
    paddingHorizontal: 16,
    flexGrow: 1,
  },
});
