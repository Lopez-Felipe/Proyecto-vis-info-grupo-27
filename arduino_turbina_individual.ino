// ==============================================================================
// ARDUINO: TURBINA INDIVIDUAL (RENOVABLE VS FÓSIL)
// Proyecto: Carrera de Descarbonización (Grupo 27 - IIC2026)
// ==============================================================================
// Controla 1 servomotor continuo en Pin 9 según la velocidad de renovables.
// Protocolo Serial Web Serial a 9600 baudios:
// - Recibe el porcentaje limpio directo: "65\n"
// - O el comando de parada: "STOP\n"
// ==============================================================================

#include <Servo.h>

const int PIN_SERVO = 9;
const int PIN_LED = 6;

Servo servoTurbina;

// Calibración para Servo de Rotación Continua (MG90S 360°)
// 90 = Parado
// 93 = Giro mínimo al detectar inicio de generación limpia
// 180 = Giro a máxima velocidad (100% renovable)
const int PUNTO_PARADA = 90;
const int VEL_MIN = 93;
const int VEL_MAX = 180;

void setup() {
  Serial.begin(9600);
  pinMode(PIN_LED, OUTPUT);
  servoTurbina.attach(PIN_SERVO);
  pararTurbina();
}

void loop() {
  if (Serial.available() > 0) {
    String comando = Serial.readStringUntil('\n');
    comando.trim();

    if (comando == "STOP" || comando == "0") {
      pararTurbina();
    } else {
      int porcentajeRenovable = comando.toInt();

      if (porcentajeRenovable > 0) {
        if (!servoTurbina.attached()) {
          servoTurbina.attach(PIN_SERVO);
        }

        // Mapear el % de matriz renovable a la velocidad PWM del motor
        int velocidadPWM = map(porcentajeRenovable, 1, 100, VEL_MIN, VEL_MAX);
        velocidadPWM = constrain(velocidadPWM, VEL_MIN, VEL_MAX);

        servoTurbina.write(velocidadPWM);
        digitalWrite(PIN_LED, HIGH);
      } else {
        pararTurbina();
      }
    }
  }
}

void pararTurbina() {
  servoTurbina.write(PUNTO_PARADA);
  digitalWrite(PIN_LED, LOW);
  delay(15);
  servoTurbina.detach(); // Evita giro por drift cuando está en 0 o detenido
}
