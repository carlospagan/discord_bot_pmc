require('dotenv').config();
const fs = require('fs');
const path = require('path');
const { Client, GatewayIntentBits, Collection } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

client.commands = new Collection();
client.buttons = new Collection();
client.modals = new Collection();
client.cadastros = new Map();

const commandsPath = path.join(__dirname, 'commands');
fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'))
  .forEach(file => {
    const command = require(`./commands/${file}`);
    client.commands.set(command.data.name, command);
  });

const buttonsPath = path.join(__dirname, 'interactions/buttons');
fs.readdirSync(buttonsPath).filter(file => file.endsWith('.js'))
  .forEach(file => {
    const button = require(`./interactions/buttons/${file}`);
    client.buttons.set(button.id, button);
  });

const modalsPath = path.join(__dirname, 'interactions/modals');
fs.readdirSync(modalsPath).filter(file => file.endsWith('.js'))
  .forEach(file => {
    const modal = require(`./interactions/modals/${file}`);
    client.modals.set(modal.id, modal);
  });

client.on('interactionCreate', async interaction => {

  try {
    if (interaction.isChatInputCommand()) {
      const command = client.commands.get(interaction.commandName);
      if (!command) return;
      await command.execute(interaction, client);
    }

    else if (interaction.isButton()) {
      const customId = interaction.customId;
      let button;

      if (customId === 'abrir') {
        button = client.buttons.get('abrir');
      } else if (customId === 'abrir_verificacao') {
        button = client.buttons.get('abrir_verificacao');
      } else if (customId.startsWith('pmc') || customId.startsWith('dpd')) {
        button = client.buttons.get('escolherDep');
      } else if (customId.startsWith('aprovar') || customId.startsWith('reprovar')) {
        button = client.buttons.get('aprovar');
      }

      if (button) {
        await button.execute(interaction, client);
      } else {
        console.log(`Botão com customId "${customId}" não encontrado no collection.`);
      }
    }

    else if (interaction.isModalSubmit()) {
    const modalId = interaction.customId; 
    const modal = client.modals.get(modalId);

    if (modal) {
        await modal.execute(interaction, client);
    } else {
        console.log(`Modal com id "${modalId}" não encontrado no collection.`);
    }
}

  } catch (error) {
    console.error('Erro ao tratar interação:', error);
    if (interaction.replied || interaction.deferred) {
      await interaction.followUp({ content: 'Ocorreu um erro ao processar sua interação.', ephemeral: true });
    } else {
      await interaction.reply({ content: 'Ocorreu um erro ao processar sua interação.', ephemeral: true });
    }
  }

});

client.once('ready', () => {
  console.log(`Bot online como ${client.user.tag}`);
});

client.login(process.env.DISCORD_TOKEN);