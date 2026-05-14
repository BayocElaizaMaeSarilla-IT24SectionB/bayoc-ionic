
import { IonButton, IonContent, IonHeader, IonInput, IonItem, IonLabel, IonPage, IonTitle, IonToolbar, useIonRouter } from '@ionic/react';
import { useState } from 'react';

const Login: React.FC = () => {
    const navigation = useIonRouter();
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');

    const doLogin = () => {
        if (!email || !password) {
            return;
        }
        // Add authentication logic here
        console.log('Logging in with:', { email, password });
        navigation.push('/app', 'forward', 'replace');
    };

    // Google Sign-in
    const signInWithGoogle = async () => {
        // Add Google authentication logic here
        console.log('Google sign-in clicked');
        // navigation.push('/app', 'forward', 'replace');
    };

    return (
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonTitle>Login</IonTitle>
                </IonToolbar>
            </IonHeader>
            <IonContent className="ion-padding" fullscreen>
                <div style={{ maxWidth: '400px', margin: '0 auto', marginTop: '40px' }}>
                    {/* Email Field */}
                    <IonItem>
                        <IonLabel position="floating">Email</IonLabel>
                        <IonInput
                            type="email"
                            value={email}
                            onIonChange={(e) => setEmail(e.detail.value!)}
                            clearInput
                        />
                    </IonItem>

                    {/* Password Field */}
                    <IonItem>
                        <IonLabel position="floating">Password</IonLabel>
                        <IonInput
                            type="password"
                            value={password}
                            onIonChange={(e) => setPassword(e.detail.value!)}
                            clearInput
                        />
                    </IonItem>

                    {/* Login Button */}
                    <div style={{ marginTop: '24px' }}>
                        <IonButton expand="full" onClick={doLogin} disabled={!email || !password}>
                            Login
                        </IonButton>
                    </div>

                    {/* Divider */}
                    <div style={{ textAlign: 'center', margin: '16px 0', color: '#999' }}>
                        — or —
                    </div>

                    {/* Google Sign-in Button */}
                    <IonButton expand="full" color="danger" onClick={signInWithGoogle}>
                        Sign in with Google
                    </IonButton>
                </div>
            </IonContent>
        </IonPage>
    );
};

export default Login;
