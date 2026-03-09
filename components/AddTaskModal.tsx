import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Modal,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Colors from "@/constants/colors";

interface Props {
  visible: boolean;
  onClose: () => void;
  onAdd: (title: string) => Promise<void>;
  editTask?: { id: string; title: string } | null;
  onEdit?: (id: string, title: string) => Promise<void>;
}

export function AddTaskModal({ visible, onClose, onAdd, editTask, onEdit }: Props) {
  const insets = useSafeAreaInsets();
  const [title, setTitle] = useState(editTask?.title ?? "");
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef<TextInput>(null);
  const isEditing = !!editTask;

  React.useEffect(() => {
    if (visible) {
      setTitle(editTask?.title ?? "");
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [visible, editTask]);

  const handleSubmit = async () => {
    const trimmed = title.trim();
    if (!trimmed) return;
    setIsLoading(true);
    try {
      if (isEditing && editTask && onEdit) {
        await onEdit(editTask.id, trimmed);
      } else {
        await onAdd(trimmed);
      }
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setTitle("");
      onClose();
    } catch {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setTitle("");
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={handleClose}
    >
      <Pressable style={styles.overlay} onPress={handleClose} />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.sheet}
      >
        <View style={[styles.content, { paddingBottom: insets.bottom + 16 }]}>
          <View style={styles.grabber} />
          <View style={styles.row}>
            <Text style={styles.title}>{isEditing ? "Edit task" : "New task"}</Text>
            <Pressable onPress={handleClose}>
              <Feather name="x" size={22} color={Colors.textSecondary} />
            </Pressable>
          </View>

          <View style={styles.inputWrapper}>
            <TextInput
              ref={inputRef}
              style={styles.input}
              value={title}
              onChangeText={setTitle}
              placeholder="What needs to be done?"
              placeholderTextColor={Colors.textMuted}
              multiline
              maxLength={200}
              returnKeyType="done"
              onSubmitEditing={handleSubmit}
            />
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.addBtn,
              pressed && styles.pressed,
              (!title.trim() || isLoading) && styles.disabled,
            ]}
            onPress={handleSubmit}
            disabled={!title.trim() || isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color={Colors.white} />
            ) : (
              <>
                <Feather name={isEditing ? "check" : "plus"} size={18} color={Colors.white} />
                <Text style={styles.addBtnText}>{isEditing ? "Save changes" : "Add task"}</Text>
              </>
            )}
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
  },
  sheet: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
  },
  content: {
    backgroundColor: Colors.surfaceElevated,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 12,
    gap: 16,
    borderTopWidth: 1,
    borderColor: Colors.border,
  },
  grabber: {
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.borderLight,
    alignSelf: "center",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    fontSize: 18,
    fontFamily: "Inter_600SemiBold",
    color: Colors.text,
  },
  inputWrapper: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 14,
    paddingVertical: 12,
    minHeight: 80,
  },
  input: {
    fontSize: 16,
    fontFamily: "Inter_400Regular",
    color: Colors.text,
    lineHeight: 22,
  },
  addBtn: {
    backgroundColor: Colors.accent,
    borderRadius: 12,
    height: 50,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  addBtnText: {
    color: Colors.white,
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
  },
  pressed: { opacity: 0.85 },
  disabled: { opacity: 0.5 },
});
