// Import Firebase
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, updateDoc, deleteDoc, doc, getDocs } from "firebase/firestore"; 
import { getStorage } from "firebase/storage";  
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "firebase/auth";  

// Configuración Firebase
const firebaseConfig = {
  apiKey: "AIzaSyAE8liY_s-iOBAl5kQwpVE0nNx4ShZcf5U",
  authDomain: "gera-dev-f33ea.firebaseapp.com",
  projectId: "gera-dev-f33ea",
  storageBucket: "gera-dev-f33ea.appspot.com",
  messagingSenderId: "6438215243",
  appId: "1:6438215243:web:f61802cf6904d85ec937ce"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Servicios
const db = getFirestore(app);
const storage = getStorage(app);
const auth = getAuth(app);

// ---------------------
// Funciones de Autenticación
// ---------------------

// Registrar usuario
const registrarUsuario = async (email, password) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    return userCredential.user;
  } catch (error) {
    throw error;
  }
};

// Iniciar sesión
const iniciarSesion = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return userCredential.user;
  } catch (error) {
    throw error;
  }
};

// Cerrar sesión
const cerrarSesion = async () => {
  try {
    await signOut(auth);
    return true;
  } catch (error) {
    throw error;
  }
};

// Obtener usuario actual
const obtenerUsuarioActual = () => {
  return new Promise((resolve) => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      unsubscribe();
      resolve(user);
    });
  });
};

// ---------------------
// Funciones CRUD
// ---------------------

// Colección principal
const proyectosCollection = collection(db, "portafolio");

// Obtener todos los proyectos
const obtenerProyectos = async () => {
  const snapshot = await getDocs(proyectosCollection);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

// Agregar proyecto
const agregarProyecto = async (proyecto) => {
  const docRef = await addDoc(proyectosCollection, proyecto);
  return { id: docRef.id, ...proyecto };
}

// Editar proyecto
const editarProyecto = async (id, proyecto) => {
  console.log('ID del proyecto a actualizar:', id);
  console.log('Datos limpios enviados a Firestore:', proyecto);
  const proyectoRef = doc(db, "portafolio", id);
  const { id: _, ...cleanedProyecto } = proyecto;
  await updateDoc(proyectoRef, cleanedProyecto);
  return { id, ...cleanedProyecto };
};

// Eliminar proyecto
const eliminarProyecto = async (id) => {
  const proyectoRef = doc(db, "portafolio", id);
  await deleteDoc(proyectoRef);
  return id;
};

// Exportar funciones y servicios
export {
  db,
  storage,
  auth,
  obtenerProyectos,
  agregarProyecto,
  editarProyecto,
  eliminarProyecto,
  registrarUsuario,
  iniciarSesion,
  cerrarSesion,
  obtenerUsuarioActual
};
