import React from 'react';
import styled from 'styled-components/native';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
}

const Container = styled.View`
  margin: 16px;
  background-color: ${props => props.theme.colors.surface};
  border-radius: 12px;
  shadow-color: ${props => props.theme.colors.shadow};
  shadow-offset: 0px 2px;
  shadow-opacity: 0.1;
  shadow-radius: 4px;
  elevation: 3;
`;

const Input = styled.TextInput`
  padding: 16px;
  font-size: 16px;
  color: ${props => props.theme.colors.textPrimary};
`;

const SearchBar: React.FC<SearchBarProps> = ({ 
  value, 
  onChangeText, 
  placeholder = "Buscar usuarios..." 
}) => {
  return (
    <Container>
      <Input
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#8e8e93"
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
      />
    </Container>
  );
};

export default SearchBar;