 function carre(nombre) {
  return nombre * nombre;
}
function estMajeur(age) {
  if (age >= 18) {
    return "majeur";
  } else {
    return "mineur";
  }
}
function estPalindrome(mot) {
  let motInverse = mot.split("").reverse().join("");
  return mot === motInverse;
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailRegex.test(email)) {
  alert("Email invalide");
}

const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

if (!passwordRegex.test(password)) {
  alert("Mot de passe invalide");
}