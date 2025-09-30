//Imports necessary elements from the discord.js library
const {Client, GatewayIntentBits} = require('discord.js');

//Imports the SerialPort class from the serialport library 
//that is used to communicate with the Arduino over a serial connection
const {SerialPort} = require('serialport');

//Initializes the serial connection with Arduino
const port = new SerialPort({
    path: 'COM4',
    baudRate: 9600
});

//Represents the bot that interacts with the discord API.
//Permissions to access message notifications are given
const client = new Client({
    intents: [GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent,
        GatewayIntentBits.Guilds]
});

client.once('ready', () => {
    console.log(`Logged in as ${client.user.tag}`);
});

client.on('messageCreate', (message) =>{
    if(message.author.bot) return; //ignore bot messages
    console.log(`Message from ${message.author.username}: ${message.content}`);
    port.write('1'); //Sends signal to Arduino to indicate LED notifcation
});

//Log in the bot using token
client.login(process.env.DISCORD_TOKEN)
