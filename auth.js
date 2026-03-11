// auth.js
function authorize(userRole){
    if(userRole === 'admin'){
        return true;
    } else {
        return false;
    }
}
