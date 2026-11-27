// ==============================================================================
// ARDUINO 1: TURBINA 1 (Controlada por Tarjeta ArUco ID #0)
// Proyecto: La Carrera de la Descarbonización (Grupo 27 - IIC2026)
// ==============================================================================

#include <Servo.h>

const int PIN_SERVO = 9;
const int PIN_LED = 6;

Servo servoTurbina1;

// Calibración de velocidad continua para MG90S 360°
// 90 = Detenido completamente
// 93 = Velocidad mínima de giro
// 180 = Velocidad máxima de giro (100% energía renovable)
const int PUNTO_PARADA = 90;
const int VEL_MIN = 93;
const int VEL_MAX = 180;

bool carreraActiva = false;

void setup() {
  Serial.begin(9600);
  pinMode(PIN_LED, OUTPUT);

  // Iniciar detenido: enviamos 90 y desasociamos para asegurar 0 giro hasta recibir señal de carrera
  servoTurbina1.attach(PIN_SERVO);
  pararTurbina();
}

void loop() {
  if (Serial.available() > 0) {
    String comando = Serial.readStringUntil('\n');
    comando.trim();

    if (comando == "STOP" || comando == "0") {
      pararTurbina();
    } else {
      int porcentajeLimpio = comando.toInt();

      if (porcentajeLimpio > 0) {
        if (!carreraActiva) {
          if (!servoTurbina1.attached()) {
            servoTurbina1.attach(PIN_SERVO);
          }
          carreraActiva = true;
        }

        int velocidadPWM = map(porcentajeLimpio, 1, 100, VEL_MIN, VEL_MAX);
        velocidadPWM = constrain(velocidadPWM, VEL_MIN, VEL_MAX);

        servoTurbina1.write(velocidadPWM);
        digitalWrite(PIN_LED, HIGH);
      } else {
        pararTurbina();
      }
    }
  }
}

void pararTurbina() {
  carreraActiva = false;
  servoTurbina1.write(PUNTO_PARADA);
  digitalWrite(PIN_LED, LOW);
  delay(15);
  // Al desasociar la señal PWM aseguramos al 100% que el motor no gire por ruido eléctrico o drift de punto muerto
  servoTurbina1.detach();
}
