#include <Arduino.h>
#include <Adafruit_GFX.h>
#include <Adafruit_NeoMatrix.h>
#include <Adafruit_NeoPixel.h>
#include <ThreeWire.h>
#include <RtcDS1302.h>

#define MATRIX_PIN 6
#define MATRIX_WIDTH 32
#define MATRIX_HEIGHT 8

// Змінюємо ZIGZAG на PROGRESSIVE, щоб вирівняти стовпчики!
Adafruit_NeoMatrix matrix = Adafruit_NeoMatrix(
    MATRIX_WIDTH, MATRIX_HEIGHT, MATRIX_PIN,
    NEO_MATRIX_BOTTOM + NEO_MATRIX_RIGHT + NEO_MATRIX_COLUMNS + NEO_MATRIX_ZIGZAG,
    NEO_GRB + NEO_KHZ800);

// НАЛАШТУВАННЯ МОДУЛЯ ЧАСУ (DAT -> 4, CLK -> 5, RST -> 3)
ThreeWire myWire(4, 5, 3);
RtcDS1302<ThreeWire> Rtc(myWire);

String lastTime = "";

void setup()
{
  Serial.begin(9600);
  matrix.begin();
  matrix.setBrightness(5);
  matrix.fillScreen(0);
  matrix.setCursor(0, 0);
  matrix.print("HI"); // Якщо це виведе "HI" правильно, то проблема була в RTC
  matrix.show();
}

void loop()
{
  // 1. ПРИЙОМ ДАНИХ ВІД PYTHON
  if (Serial.available() > 0)
  {
    String input = Serial.readStringUntil('\n');
    input.trim();

    if (input.length() == 5 && input[2] == ':')
    {
      int newHour = input.substring(0, 2).toInt();
      int newMinute = input.substring(3, 5).toInt();

      Rtc.SetIsWriteProtected(false); // Знімаємо захист перед записом
      RtcDateTime compiled = RtcDateTime(2026, 7, 18, newHour, newMinute, 0);
      Rtc.SetDateTime(compiled);
    }

    // Очищаємо буфер від спаму
    while (Serial.available() > 0)
    {
      Serial.read();
    }
  }

  // 2. ЗЧИТУВАННЯ ЧАСУ
  RtcDateTime now = Rtc.GetDateTime();
  String currentTime = "";

  if (now.IsValid())
  {
    // Якщо зв'язок є — виводимо час
    char timeBuffer[6];
    snprintf(timeBuffer, sizeof(timeBuffer), "%02d:%02d", now.Hour(), now.Minute());
    currentTime = String(timeBuffer);
  }
  else
  {
    // Якщо зв'язку немає — аварійні прочерки
    currentTime = "--:--";
  }

  // 3. ВИВЕДЕННЯ НА МАТРИЦЮ
  if (currentTime != lastTime)
  {
    matrix.fillScreen(0);
    matrix.setCursor(2, 0);
    matrix.print(currentTime);
    matrix.show();

    lastTime = currentTime;
  }

  delay(500);
}