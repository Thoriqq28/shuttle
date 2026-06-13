import { IonContent, IonPage } from "@ionic/react";
import "./Splash.css";

const Splash: React.FC = () => {
  return (
    <IonPage>
      <IonContent fullscreen>
        <div className="splash-container">

          <div className="logo-circle">
            🏸
          </div>

          <h1>SHUTTLE</h1>

          <p>Smash Your Racket</p>

        </div>
      </IonContent>
    </IonPage>
  );
};

export default Splash;