import React from 'react';
import { Linking } from 'react-native';
import styled from 'styled-components/native';
import { RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../shared/types/Navigation';
import { generateAvatarUrl } from '../shared/utils/avatarUtils';
import { formatAddress } from '../shared/utils/userUtils';

type UserDetailsScreenRouteProp = RouteProp<RootStackParamList, 'UserDetails'>;
type UserDetailsScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'UserDetails'>;

interface UserDetailsScreenProps {
  route: UserDetailsScreenRouteProp;
  navigation: UserDetailsScreenNavigationProp;
}

const UserDetailsScreen: React.FC<UserDetailsScreenProps> = ({ route }) => {
  const { user } = route.params;

  const handleEmailPress = () => {
    Linking.openURL(`mailto:${user.email}`);
  };

  const handlePhonePress = () => {
    Linking.openURL(`tel:${user.phone}`);
  };

  const handleWebsitePress = () => {
    Linking.openURL(`https://${user.website}`);
  };

  return (
    <Container showsVerticalScrollIndicator={false}>
      <HeaderCard>
        <Avatar source={{ uri: generateAvatarUrl(user.name) }} />
        <HeaderName>{user.name}</HeaderName>
        <HeaderUsername>@{user.username}</HeaderUsername>
      </HeaderCard>

      <Section>
        <SectionHeader>
          <Ionicons name="call" size={20} color="#007AFF" />
          <SectionTitle>Información de Contacto</SectionTitle>
        </SectionHeader>

        <ItemRow>
          <IconSlot>
            <Ionicons name="mail" size={20} color="#34C759" />
          </IconSlot>
          <ItemContent>
            <ItemLabel>Email</ItemLabel>
            <ItemLink onPress={handleEmailPress}>{user.email}</ItemLink>
          </ItemContent>
        </ItemRow>

        <ItemRow>
          <IconSlot>
            <Ionicons name="call" size={20} color="#FF9500" />
          </IconSlot>
          <ItemContent>
            <ItemLabel>Teléfono</ItemLabel>
            <ItemLink onPress={handlePhonePress}>{user.phone}</ItemLink>
          </ItemContent>
        </ItemRow>

        <ItemRow>
          <IconSlot>
            <Ionicons name="globe" size={20} color="#5856D6" />
          </IconSlot>
          <ItemContent>
            <ItemLabel>Sitio Web</ItemLabel>
            <ItemLink onPress={handleWebsitePress}>{user.website}</ItemLink>
          </ItemContent>
        </ItemRow>
      </Section>

      <Section>
        <SectionHeader>
          <Ionicons name="location" size={20} color="#FF3B30" />
          <SectionTitle>Dirección</SectionTitle>
        </SectionHeader>
        <ItemRow>
          <IconSlot>
            <Ionicons name="home" size={20} color="#8E8E93" />
          </IconSlot>
          <BodyText>{formatAddress(user.address)}</BodyText>
        </ItemRow>
      </Section>

      <Section>
        <SectionHeader>
          <Ionicons name="business" size={20} color="#FF9500" />
          <SectionTitle>Empresa</SectionTitle>
        </SectionHeader>

        <ItemRow>
          <IconSlot>
            <Ionicons name="briefcase" size={20} color="#007AFF" />
          </IconSlot>
          <ItemContent>
            <ItemLabel>Nombre</ItemLabel>
            <BodyText>{user.company.name}</BodyText>
          </ItemContent>
        </ItemRow>

        <ItemRow>
          <IconSlot>
            <Ionicons name="chatbubble" size={20} color="#34C759" />
          </IconSlot>
          <ItemContent>
            <ItemLabel>Frase</ItemLabel>
            <BodyText style={{ fontStyle: 'italic' }}>
              "{user.company.catchPhrase}"
            </BodyText>
          </ItemContent>
        </ItemRow>

        <ItemRow>
          <IconSlot>
            <Ionicons name="trending-up" size={20} color="#5856D6" />
          </IconSlot>
          <ItemContent>
            <ItemLabel>Negocio</ItemLabel>
            <BodyText>{user.company.bs}</BodyText>
          </ItemContent>
        </ItemRow>
      </Section>
    </Container>
  );
};

export default UserDetailsScreen;

// Styled Components
const Container = styled.ScrollView`
  flex: 1;
  background-color: ${props => props.theme.colors.background};
`;

const HeaderCard = styled.View`
  background-color: ${props => props.theme.colors.surface};
  padding: 32px;
  align-items: center;
  margin-bottom: 16px;
  shadow-color: ${props => props.theme.colors.shadow};
  shadow-offset: 0px 2px;
  shadow-opacity: 0.1;
  shadow-radius: 4px;
  elevation: 3;
`;

const Avatar = styled.Image`
  width: 100px;
  height: 100px;
  border-radius: 50px;
  margin-bottom: 16px;
  border-width: 4px;
  border-color: ${props => props.theme.colors.primary};
`;

const HeaderName = styled.Text`
  font-size: 24px;
  font-weight: 700;
  color: ${props => props.theme.colors.textPrimary};
  margin-bottom: 8px;
  text-align: center;
`;

const HeaderUsername = styled.Text`
  font-size: 16px;
  color: ${props => props.theme.colors.textSecondary};
`;

const Section = styled.View`
  background-color: ${props => props.theme.colors.surface};
  margin: 0 16px 16px 16px;
  padding: 20px;
  border-radius: 12px;
  shadow-color: ${props => props.theme.colors.shadow};
  shadow-offset: 0px 2px;
  shadow-opacity: 0.1;
  shadow-radius: 4px;
  elevation: 3;
`;

const SectionHeader = styled.View`
  flex-direction: row;
  align-items: center;
  margin-bottom: 16px;
`;

const SectionTitle = styled.Text`
  font-size: 18px;
  font-weight: 600;
  color: ${props => props.theme.colors.textPrimary};
  margin-left: 8px;
`;

const ItemRow = styled.View`
  margin-bottom: 16px;
  flex-direction: row;
  align-items: flex-start;
`;

const IconSlot = styled.View`
  width: 24px;
  height: 24px;
  margin-right: 12px;
  margin-top: 2px;
  align-items: center;
  justify-content: center;
`;

const ItemContent = styled.View`
  flex: 1;
`;

const ItemLabel = styled.Text`
  font-size: 14px;
  font-weight: 600;
  color: ${props => props.theme.colors.textSecondary};
  margin-bottom: 4px;
`;

const ItemLink = styled.Text`
  font-size: 16px;
  color: ${props => props.theme.colors.primary};
  text-decoration: underline;
`;

const BodyText = styled.Text`
  font-size: 16px;
  color: ${props => props.theme.colors.textPrimary};
`;