import { useState } from 'react';
import { View, TextInput, Button } from 'react-native';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../FirebaseConfig';

export default function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSignup() {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      console.log("account created");
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 24 }}>
      <TextInput
        placeholder="Email"
        value={ email }
        onChangeText={ setEmail }
        autoCapitalize="none"
        style={{ borderWidth: 1, padding: 12 }}
      />
      <TextInput
        placeholder="Password"
        value={ password }
        secureTextEntry
        onChangeText={ setPassword }
        autoCapitalize="none"
        style={{ borderWidth: 1, padding: 12, marginTop: 12 }}
      />
      <Button title="Sign up" onPress={ handleSignup } />
    </View>
  );
}