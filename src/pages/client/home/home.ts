//No se usa esta pagina para esta entrega, pero se deja como referencia para futuras entregas, ya que es la pagina a la que se redirige al cliente despues de iniciar sesion, y desde donde se pueden hacer las peticiones a la API protegida con JWT.

import { checkAuhtUser, logout } from "../../../utils/auth";

const buttonLogout = document.getElementById(
  "logoutButton"
) as HTMLButtonElement;
buttonLogout?.addEventListener("click", () => {
  logout();
});


const initPage = () => {
  console.log("inicio de pagina");
  checkAuhtUser(
    "/src/pages/auth/login/login.html",
    "/src/pages/admin/home/home.html",
    "client"
  );
};
initPage();
