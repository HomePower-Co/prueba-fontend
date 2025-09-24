
import React from 'react';
import { Animated, Text, Image } from 'react-native';
import styled from 'styled-components/native';
import { User } from '../types/User';

const CardContainer = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  padding: 16px;
  margin: 8px;
  background-color: #f0f0f0;
  border-radius: 12px;
  elevation: 2;
`;

const Avatar = styled.Image`
  width: 50px;
  height: 50px;
  border-radius: 25px;
  margin-right: 16px;
`;

const InfoContainer = styled.View`
  flex: 1;
`;

const UserCard = ({ user, onPress }: { user: User; onPress: () => void }) => {
  const scale = new Animated.Value(1);

  const onPressIn = () => Animated.spring(scale, { toValue: 0.95, useNativeDriver: true }).start();
  const onPressOut = () => Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start();

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <CardContainer onPress={onPress} onPressIn={onPressIn} onPressOut={onPressOut}>
        <Avatar source={{ uri: `https://i.pravatar.cc/150?img=${user.id}` }} />
        <InfoContainer>
          <Text style={{ fontWeight: 'bold', fontSize: 16 }}>{user.name}</Text>
          <Text>{user.email}</Text>
        </InfoContainer>
      </CardContainer>
    </Animated.View>
  );
};

export default UserCard;
