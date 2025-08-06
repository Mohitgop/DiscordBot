import { Client, GatewayIntentBits } from 'discord.js';

const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent,] });

client.on("messageCreate", (message) => {
    if (message.author.bot) return;
    if (message.content.startsWith("create")) {
        const url = message.content.split("create")[1];
        return message.reply({
            content: "Generating Short ID for" + url,
        });
    }
    message.reply({
        content: "Hello, From Bot!",
    });
});

client.on("interactionCreate", (interaction) => {
    console.log(interaction);
    interaction.reply("Pong!");
});

client.login(
    "MTQwMDE0MjgxMjY4MjY1MzgyOA.GJPzYy.5YDMqrO-gtHV9FLSMSdWLDe6th-EyG8uydcJXw"
);