// login.js
function login(user, password, storedPassword){
    if(password === storedPassword){
        return true;
    } else {
        return false;
    }
}
