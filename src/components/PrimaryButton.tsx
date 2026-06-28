import React from 'react';
import {Pressable, StyleSheet, Text} from 'react-native';

type Props = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
};

export function PrimaryButton({title, onPress, disabled}: Props) {
  return (
    <Pressable style={[styles.button, disabled && styles.disabled]} onPress={onPress} disabled={disabled}>
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {backgroundColor: '#0f766e', borderRadius: 12, padding: 16, alignItems: 'center'},
  disabled: {opacity: 0.5},
  text: {color: 'white', fontWeight: '700'},
});
