import { REST, Routes } from 'discord.js';

const commands = [
    {
        name: "create",
        description: "Create a new short URL",
    },
];

const rest = new REST({ version: "10" }).setToken("MTQwMDE0MjgxMjY4MjY1MzgyOA.GJPzYy.5YDMqrO-gtHV9FLSMSdWLDe6th-EyG8uydcJXw");

(async () => {
    try {
        console.log("Started refreshing application (/) commands.");
        await rest.put(Routes.applicationCommands("1400142812682653828"), {
            body: commands,
        });
        console.log("Successfully reloaded application (/) commands.");
    } catch (error) {
        console.error(error);
    }
})();
