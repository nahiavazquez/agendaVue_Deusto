import { db } from './vuefire-agenda.js';
import { collection, getDocs, addDoc, query, where, deleteDoc } from 'https://www.gstatic.com/firebasejs/9.6.7/firebase-firestore.js';

const app = new Vue({
    el: "#app",
    data: {
        contactos: [],
        contactsRef: null,
        nuevoNombre: '',
        nuevoEmail: '',
        nuevoTelefono: ''
    },
    created(){
        this.contactsRef = collection(db,'Contactos')
        this.fetchContacts();
    },
    methods: {
        async añadirUsuario(event) {
            const telefonoComoNumero = parseInt(this.nuevoTelefono.replace(/\s/g, ''), 10);

            await addDoc(this.contactsRef, {
                name: this.nuevoNombre,
                email: this.nuevoEmail,
                phone: telefonoComoNumero
            });

            this.nuevoNombre = '';
            this.nuevoEmail = '';
            this.nuevoTelefono = '';

            this.fetchContacts();
        },
        async fetchContacts(){
            const contactoSnapshot = await getDocs(this.contactsRef);
            this.contactos = contactoSnapshot.docs.map(doc => doc.data());
        },
        async borrarUsuario(phoneToDelete){
            const contactsRef = collection(db, 'Contactos');
            const q = query(contactsRef, where("phone", "==", phoneToDelete));
            const querySnapshot = await getDocs(q);
            
            querySnapshot.forEach(async (doc) => {
                await deleteDoc(doc.ref);
            });

            this.fetchContacts();
        }
    }
});

document.getElementById('addButton').addEventListener('click', function() {
    app.$options.methods.añadirUsuario.call(app);
});
