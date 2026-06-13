import { IonButton, IonContent, IonPage } from "@ionic/react";
import { useHistory } from "react-router-dom";
import "./Welcome.css";

const Welcome: React.FC = () => {
  const history = useHistory();

  return (
    <IonPage>
      <IonContent fullscreen>

        <div className="welcome-container">

          <div className="green-section">

            <div className="logo-circle">
              🏸
            </div>

            <h1>SHUTTLE</h1>

            <p>Smash Your Racket</p>

          </div>

          <div className="white-section">

            <IonButton
              expand="block"
              className="login-btn"
              onClick={() => history.push("/login")}
            >
              Login
            </IonButton>

            <IonButton
              expand="block"
              fill="outline"
              className="register-btn"
              onClick={() => history.push("/register")}
            >
              Register
            </IonButton>

          </div>

        </div>

      </IonContent>
    </IonPage>
  );
};

export default Welcome;