import React from 'react';
import styled from 'styled-components/native';
import { User } from '../entities/User';
import { transformUserToListItem } from '../shared/utils/userUtils';

interface UserCardProps {
  user: User;
  onPress: () => void;
}

const Card = styled.TouchableOpacity`
  background-color: ${props => props.theme.colors.surface};
  margin: 8px 16px;
  padding: 16px;
  border-radius: 14px;
  border-width: 1px;
  border-color: ${props => props.theme.colors.border};
  shadow-color: ${props => props.theme.colors.shadow};
  shadow-offset: 0px 4px;
  shadow-opacity: 0.12;
  shadow-radius: 8px;
  elevation: 4;
`;

const Row = styled.View`
  flex-direction: row;
  align-items: center;
`;

const Avatar = styled.Image`
  width: 56px;
  height: 56px;
  border-radius: 28px;
  margin-right: 16px;
  border-width: 2px;
  border-color: ${props => props.theme.colors.primary};
`;

const Name = styled.Text`
  font-size: 17px;
  font-weight: 700;
  color: ${props => props.theme.colors.textPrimary};
  margin-bottom: 2px;
`;

const Email = styled.Text`
  font-size: 13px;
  color: ${props => props.theme.colors.textSecondary};
`;

const InfoColumn = styled.View`
  flex: 1;
`;

const UserCard: React.FC<UserCardProps> = ({ user, onPress }) => {
  const userListItem = transformUserToListItem(user);
  return (
    <Card onPress={onPress} activeOpacity={0.8}>
      <Row>
        <Avatar source={{ uri: userListItem.avatar }} />
        <InfoColumn>
          <Name numberOfLines={1}>{userListItem.name}</Name>
          <Email numberOfLines={1}>{userListItem.email}</Email>
        </InfoColumn>
      </Row>
    </Card>
  );
};

export default UserCard;