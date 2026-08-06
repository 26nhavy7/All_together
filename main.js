const firebaseConfig = {
  
};


firebase.initializeApp(firebaseConfig);


const database = firebase.database().ref('scores');
