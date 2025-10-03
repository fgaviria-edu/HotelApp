/* import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div style={{ textAlign: "center" }}>
      <h1 style={{ margin: "30px" }}>Error 404, Pagina no encontrada</h1>
      <Link to="/">Volver al inicio</Link>
    </div>
  );
}
 */

import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="w3-container w3-center w3-padding-64">
      <h1 className="w3-xxxlarge w3-text-red">404 - Página no encontrada</h1>
      <p className="w3-large">Lo sentimos, la página que buscas no existe.</p>
      <Link to="/" className="w3-button w3-black w3-margin-top">
        Volver al inicio
      </Link>
    </div>
  );
}
