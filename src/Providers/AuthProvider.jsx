
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from "firebase/auth";
import { createContext, useEffect, useState } from "react";
import auth from "../Firebase/firebase.config";
import PropTypes from 'prop-types'; 
import { GithubAuthProvider, GoogleAuthProvider } from "firebase/auth";

export const AuthContext = createContext(null)
const AuthProvider = ({children}) => {
  const googleProvider = new GoogleAuthProvider();
  const githubProvider = new GithubAuthProvider();
  const [user, setUser] = useState(null);
  const [loading,setLoading] = useState(true);

  const createUser = (email,password)=>{
    setLoading(true);
    return createUserWithEmailAndPassword(auth,email,password);
    
  }

  const signInUser = (email,password)=>{
    setLoading(true);
    return signInWithEmailAndPassword(auth,email,password);
   
  }
    
    //  Sign in with   Social Media 
  const signInWithGoogle =()=>{
  return signInWithPopup(auth,googleProvider)
  }

  const signInWithGithub =()=>{
  return  signInWithPopup(auth,githubProvider)
  }


  const signOutUser = ()=>{
    setLoading(true);
  return  signOut(auth);
 
  }

  useEffect(()=>{
    const unSubscribed = onAuthStateChanged(auth,currentUser=>{
      setUser(currentUser);
      setLoading(false);
    })
    return ()=>{
      unSubscribed();
    }
  },[])

  const authInfo = {
    user,
    setUser,
    createUser,
    signInUser,
    signInWithGoogle,
    signInWithGithub,
    signOutUser,
    loading
  }
  return (
    <AuthContext.Provider value={authInfo}>
      {children}
    </AuthContext.Provider>
  );
};
AuthProvider.propTypes = {
  children : PropTypes.node.isRequired
}
export default AuthProvider;