# LED Notifier Project

A hardware/software system that provides visual message notifications for Discord users using an Arduino Nano and external LEDs.

## Hardware Setup
To use this project, you'll need an Arduino Nano, a breadboard, a red LED, a resistor, and jumper wires. 

Follow the instructions below to match the required Arduino Nano setup as seen in the included image.

**1. Mount the Arduino Nano** 
- Place the Nano in the center of the breadboard so that each row of pins is accessible, as shown in the image. 

**2. Connect the LED:**
- Insert the **long leg (anode, +)** of the LED into the breadboard **row 17, column j**.
- Insert the **short leg (cathode, -)** of the LED into breadboard **row 17, column - (negative rail on the right side of the Nano)**.

**3. Connect the resistor**
- Insert one end of the resistor into the same row as the LED's **cathode (row 17)**.
- Insert the other end into a port on the same row as Digital Pin 5 of the Arduino Nano **(row 8, column j)**.

**4. Add the jumper wire:**
- Connect a wire from the GND pin on the right side of the Arduino Nano **(row 12, column i)** to the negative rail of the same row **(row 12, column -)**.

**5. Power the circuit**
- Connect the Arduino Nano to your computer using the **mini-USB cable** at the top of the Nano.

![arduino-setup-image](led_notifier_arduino_nano_setup.png)

## Installation

**1. Clone the repository**

```bash
git clone https://github.com/verziee/led-notifier.git
cd led-notifier
```

**2. Set up Arduino Nano**
- Download the [Arduino IDE](https://www.arduino.cc/en/software/).
- Open the ```arduino/led_notifier.ino``` file in the Arduino IDE.
- Connect your Arduino Nano via the mini-USB.
- Select the Arduino Nano board at the top of the Arduino IDE and upload the code to the board (via the arrow icon).

**3. Create a Discord bot**
- Go to the [Discord Developer Portal](https://discord.com/developers/applications) and click **New Application**.
- Name the application "LED Notifier" (or whatever you want your bot to be named).
- In the left menu, select **Bot**.
- Under **Token**, click **Reset Token** and copy it (you'll use this in your ```.env``` file).
  - Create a ```.env``` file in the project directory and add ```DISCORD_TOKEN=your_discord_bot_token```, replacing the value with your generated token.
- Scroll down and enable the **Message Content Intent** and **Server Members Intent** options under *Privileged Gateway Intents*.
- In the left menu, under **OAuth2 -> URL Generator**, check:
  - **bot** (in scopes).
  - **Read Messages/View Channels** and **Send Messages** (in bot permissions).
- Copy the generated URL into your browser, then invite your bot to your server.

**4. Run ```LED_notifier.js```**
- While running, anytime a message is sent to a server that your bot is in, the LED on the Arduino Nano should flash in real time, visually indicating a message has been recieved.


## Video Demonstration
- Watch the [Video Demo](https://youtu.be/2K50dszCtr0) of the LED Notifier prototype in action!
