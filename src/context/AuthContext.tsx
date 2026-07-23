import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  ConfirmationResult,
} from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp, onSnapshot, collection } from 'firebase/firestore';
import { auth, db, googleProvider } from '../firebase';

export interface SubscriptionRequest {
  id: string;
  uid: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  senderPhone: string;
  planName: string;
  price: string;
  paymentMethod: string;
  trxId: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

interface AuthContextType {
  currentUser: User | null;
  loading: boolean;
  isAdmin: boolean;
  isPro: boolean;
  userPlan: string;
  userPendingRequest: SubscriptionRequest | null;
  pendingRequestsList: SubscriptionRequest[];
  signupWithEmail: (name: string, email: string, pass: string) => Promise<void>;
  loginWithEmail: (email: string, pass: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  setupRecaptcha: (containerId: string) => RecaptchaVerifier;
  sendPhoneOtp: (phoneNumber: string, recaptchaVerifier: RecaptchaVerifier) => Promise<ConfirmationResult>;
  verifyPhoneOtp: (confirmationResult: ConfirmationResult, code: string, name?: string) => Promise<void>;
  upgradeToPro: (planName: string, method: string, trxId: string) => Promise<void>;
  requestSubscription: (
    planName: string,
    price: string,
    method: string,
    senderPhone: string,
    trxId: string
  ) => Promise<void>;
  approveSubscriptionRequest: (requestId: string, targetUid: string, planName: string) => Promise<void>;
  rejectSubscriptionRequest: (requestId: string, targetUid: string) => Promise<void>;
  logout: () => Promise<void>;
  isAuthModalOpen: boolean;
  openAuthModal: (mode?: 'login' | 'signup') => void;
  closeAuthModal: () => void;
  authModalMode: 'login' | 'signup';
  setAuthModalMode: (mode: 'login' | 'signup') => void;
  isSubscriptionModalOpen: boolean;
  openSubscriptionModal: () => void;
  closeSubscriptionModal: () => void;
  isAdminModalOpen: boolean;
  openAdminModal: () => void;
  closeAdminModal: () => void;
}

const ADMIN_EMAIL = 'ahmadshorif00001@gmail.com';

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [isPro, setIsPro] = useState<boolean>(false);
  const [userPlan, setUserPlan] = useState<string>('Free');

  const [userPendingRequest, setUserPendingRequest] = useState<SubscriptionRequest | null>(null);
  const [pendingRequestsList, setPendingRequestsList] = useState<SubscriptionRequest[]>([]);

  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'signup'>('login');

  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState<boolean>(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState<boolean>(false);

  const openAuthModal = (mode: 'login' | 'signup' = 'login') => {
    setAuthModalMode(mode);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  const openSubscriptionModal = () => {
    setIsSubscriptionModalOpen(true);
  };

  const closeSubscriptionModal = () => {
    setIsSubscriptionModalOpen(false);
  };

  const openAdminModal = () => {
    setIsAdminModalOpen(true);
  };

  const closeAdminModal = () => {
    setIsAdminModalOpen(false);
  };

  // Sync user record to Firestore initially
  const syncUserData = async (user: User, additionalData?: { name?: string }) => {
    const userIsAdmin = user.email === ADMIN_EMAIL;

    try {
      const userRef = doc(db, 'users', user.uid);
      const userSnap = await getDoc(userRef);

      if (!userSnap.exists()) {
        const initialDoc = {
          uid: user.uid,
          displayName: additionalData?.name || user.displayName || user.phoneNumber || 'জাপানি শিক্ষার্থী',
          email: user.email || '',
          phoneNumber: user.phoneNumber || '',
          photoURL: user.photoURL || '',
          providerId: user.providerData[0]?.providerId || 'email',
          role: userIsAdmin ? 'admin' : 'user',
          isSubscribed: userIsAdmin,
          plan: userIsAdmin ? 'Admin VIP' : 'Free',
          createdAt: serverTimestamp(),
          lastLoginAt: serverTimestamp(),
          level: 'N5',
          points: 100,
        };
        await setDoc(userRef, initialDoc);
        setIsAdmin(userIsAdmin);
        setIsPro(userIsAdmin);
        setUserPlan(userIsAdmin ? 'Admin VIP' : 'Free');
      } else {
        const data = userSnap.data();
        const existingIsPro = userIsAdmin || data?.isSubscribed === true;
        const existingPlan = userIsAdmin ? 'Admin VIP' : data?.plan || 'Free';

        await setDoc(
          userRef,
          {
            lastLoginAt: serverTimestamp(),
            displayName: additionalData?.name || user.displayName || data?.displayName || user.phoneNumber || 'জাপানি শিক্ষার্থী',
            phoneNumber: user.phoneNumber || data?.phoneNumber || '',
            photoURL: user.photoURL || data?.photoURL || '',
            role: userIsAdmin ? 'admin' : (data?.role || 'user'),
            isSubscribed: existingIsPro,
            plan: existingPlan,
          },
          { merge: true }
        );

        setIsAdmin(userIsAdmin || data?.role === 'admin');
        setIsPro(existingIsPro);
        setUserPlan(existingPlan);
        if (data?.pendingRequest) {
          setUserPendingRequest(data.pendingRequest as SubscriptionRequest);
        }
      }
    } catch (err) {
      console.warn('Firestore user sync warning:', err);
      setIsAdmin(userIsAdmin);
      setIsPro(userIsAdmin);
      setUserPlan(userIsAdmin ? 'Admin VIP' : 'Free');
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        await syncUserData(user);
      } else {
        setIsAdmin(false);
        setIsPro(false);
        setUserPlan('Free');
        setUserPendingRequest(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  // Live user doc listener
  useEffect(() => {
    if (!currentUser) return;

    const userRef = doc(db, 'users', currentUser.uid);
    const unsub = onSnapshot(
      userRef,
      (docSnap) => {
        if (docSnap.exists()) {
          const data = docSnap.data();
          const userIsAdmin = currentUser.email === ADMIN_EMAIL || data?.role === 'admin';
          setIsAdmin(userIsAdmin);
          setIsPro(userIsAdmin || data?.isSubscribed === true);
          setUserPlan(userIsAdmin ? 'Admin VIP' : data?.plan || 'Free');

          if (data?.pendingRequest) {
            setUserPendingRequest(data.pendingRequest as SubscriptionRequest);
          }
        }
      },
      (err) => console.warn('User snapshot error:', err)
    );

    return () => unsub();
  }, [currentUser]);

  // Live Admin pending requests listener
  useEffect(() => {
    if (!currentUser || !isAdmin) {
      setPendingRequestsList([]);
      return;
    }

    const reqsRef = collection(db, 'subscription_requests');
    const unsubReqs = onSnapshot(
      reqsRef,
      (snapshot) => {
        const list: SubscriptionRequest[] = [];
        snapshot.forEach((d) => {
          list.push(d.data() as SubscriptionRequest);
        });
        list.sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());
        setPendingRequestsList(list);
      },
      (err) => console.warn('Requests snapshot error:', err)
    );

    return () => unsubReqs();
  }, [currentUser, isAdmin]);

  const signupWithEmail = async (name: string, email: string, pass: string) => {
    const res = await createUserWithEmailAndPassword(auth, email, pass);
    if (res.user) {
      await updateProfile(res.user, { displayName: name });
      await syncUserData(res.user, { name });
    }
  };

  const loginWithEmail = async (email: string, pass: string) => {
    const res = await signInWithEmailAndPassword(auth, email, pass);
    if (res.user) {
      await syncUserData(res.user);
    }
  };

  const loginWithGoogle = async () => {
    const res = await signInWithPopup(auth, googleProvider);
    if (res.user) {
      await syncUserData(res.user);
    }
  };

  const setupRecaptcha = (containerId: string) => {
    return new RecaptchaVerifier(auth, containerId, {
      size: 'invisible',
      callback: () => {},
    });
  };

  const sendPhoneOtp = async (phoneNumber: string, recaptchaVerifier: RecaptchaVerifier) => {
    return await signInWithPhoneNumber(auth, phoneNumber, recaptchaVerifier);
  };

  const verifyPhoneOtp = async (confirmationResult: ConfirmationResult, code: string, name?: string) => {
    const res = await confirmationResult.confirm(code);
    if (res.user) {
      if (name) {
        await updateProfile(res.user, { displayName: name });
      }
      await syncUserData(res.user, { name });
    }
  };

  // Immediate upgrade for admin fallback
  const upgradeToPro = async (planName: string, method: string, trxId: string) => {
    if (!currentUser) return;
    try {
      const userRef = doc(db, 'users', currentUser.uid);
      await setDoc(
        userRef,
        {
          isSubscribed: true,
          plan: planName,
          paymentMethod: method,
          lastTransactionId: trxId,
          subscribedAt: serverTimestamp(),
        },
        { merge: true }
      );
      setIsPro(true);
      setUserPlan(planName);
    } catch (err) {
      console.warn('Upgrade error:', err);
      setIsPro(true);
      setUserPlan(planName);
    }
  };

  // User submits a subscription request for Admin approval
  const requestSubscription = async (
    planName: string,
    price: string,
    method: string,
    senderPhone: string,
    trxId: string
  ) => {
    if (!currentUser) throw new Error('লগইন করা প্রয়োজন');

    const reqId = `${currentUser.uid}_${Date.now()}`;
    const newReq: SubscriptionRequest = {
      id: reqId,
      uid: currentUser.uid,
      userName: currentUser.displayName || 'জাপানি শিক্ষার্থী',
      userEmail: currentUser.email || '',
      userPhone: currentUser.phoneNumber || '',
      senderPhone,
      planName,
      price,
      paymentMethod: method,
      trxId,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    try {
      // 1. Save to subscription_requests collection
      await setDoc(doc(db, 'subscription_requests', reqId), newReq);

      // 2. Save/update user's doc
      await setDoc(
        doc(db, 'users', currentUser.uid),
        { pendingRequest: newReq },
        { merge: true }
      );

      setUserPendingRequest(newReq);
    } catch (err) {
      console.error('Request subscription error:', err);
      // Fallback local memory
      setUserPendingRequest(newReq);
      setPendingRequestsList((prev) => [newReq, ...prev]);
    }
  };

  // Admin approves subscription request
  const approveSubscriptionRequest = async (requestId: string, targetUid: string, planName: string) => {
    try {
      // 1. Update subscription_requests
      await setDoc(
        doc(db, 'subscription_requests', requestId),
        {
          status: 'approved',
          approvedAt: new Date().toISOString(),
        },
        { merge: true }
      );

      // 2. Update target user's doc
      await setDoc(
        doc(db, 'users', targetUid),
        {
          isSubscribed: true,
          plan: planName,
          'pendingRequest.status': 'approved',
        },
        { merge: true }
      );

      setPendingRequestsList((prev) =>
        prev.map((r) => (r.id === requestId ? { ...r, status: 'approved' } : r))
      );
    } catch (err) {
      console.error('Approve subscription error:', err);
      throw err;
    }
  };

  // Admin rejects subscription request
  const rejectSubscriptionRequest = async (requestId: string, targetUid: string) => {
    try {
      await setDoc(
        doc(db, 'subscription_requests', requestId),
        {
          status: 'rejected',
          rejectedAt: new Date().toISOString(),
        },
        { merge: true }
      );

      await setDoc(
        doc(db, 'users', targetUid),
        {
          'pendingRequest.status': 'rejected',
        },
        { merge: true }
      );

      setPendingRequestsList((prev) =>
        prev.map((r) => (r.id === requestId ? { ...r, status: 'rejected' } : r))
      );
    } catch (err) {
      console.error('Reject subscription error:', err);
      throw err;
    }
  };

  const logout = async () => {
    await signOut(auth);
  };

  const value = {
    currentUser,
    loading,
    isAdmin,
    isPro,
    userPlan,
    userPendingRequest,
    pendingRequestsList,
    signupWithEmail,
    loginWithEmail,
    loginWithGoogle,
    setupRecaptcha,
    sendPhoneOtp,
    verifyPhoneOtp,
    upgradeToPro,
    requestSubscription,
    approveSubscriptionRequest,
    rejectSubscriptionRequest,
    logout,
    isAuthModalOpen,
    openAuthModal,
    closeAuthModal,
    authModalMode,
    setAuthModalMode,
    isSubscriptionModalOpen,
    openSubscriptionModal,
    closeSubscriptionModal,
    isAdminModalOpen,
    openAdminModal,
    closeAdminModal,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
