const int pinLED = 5;

void setup() {
  Serial.begin(9600);
  pinMode(pinLED, OUTPUT); // LED pin
}

void loop() {
  if (Serial.available()) {
    char c = Serial.read();
    if (c == '1') {
      digitalWrite(pinLED, HIGH);
      delay(200);
      digitalWrite(pinLED, LOW);
      delay(200);
      digitalWrite(pinLED, HIGH);
      delay(200);
      digitalWrite(pinLED, LOW);
      delay(200);
      digitalWrite(pinLED, HIGH);
      delay(200);
      digitalWrite(pinLED, LOW);
    }
  }
}

