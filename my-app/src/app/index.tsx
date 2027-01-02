import { useState, useEffect } from 'react';
import { View, Text, TextInput, Button } from 'react-native';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged, signOut, User } from 'firebase/auth';
import { auth } from '../../FirebaseConfig';

export default function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    return onAuthStateChanged(auth, setUser)
  }, [])

  async function handleSignup() {
    try {
      setError("");
      await createUserWithEmailAndPassword(auth, email, password);
      console.log("account created");
    } catch (err) {
      console.log(err);
      setError("Couldn't create account");
    }
  }

  async function handleSignin() {
    try {
      setError("");
      await signInWithEmailAndPassword(auth, email, password);
      console.log("signed in");
    } catch (err) {
      console.log(err)
      setError("Couldn't sign in");
    }
  }

  if (user) {
    return (
      <View style={{flex: 1, justifyContent: 'center', padding: 24}}>
        <Text>Signed in as { user.email }</Text>
        <Button title="Sign out" onPress={() => signOut(auth)} />
      </View>
    )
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
      <Text>{ error }</Text>
      <Button title="Sign up" onPress={ handleSignup } />
      <Button title="Sign in" onPress={ handleSignin } />
    </View>
  );
}