const { 
    ModalBuilder, 
    TextInputBuilder, 
    TextInputStyle, 
    ActionRowBuilder 
} = require('discord.js');

const codigos = new Map();

module.exports = {
    id: 'abrir_verificacao', // 🔑 ID usado no client.buttons
    async execute(interaction) {

        const codigo = Math.floor(1000 + Math.random() * 9000).toString();
        codigos.set(interaction.user.id, codigo);

        const modal = new ModalBuilder()
            .setCustomId('verificacao_modal') 
            .setTitle('Verificação');

        const input = new TextInputBuilder()
            .setCustomId('codigo_input')
            .setLabel(`Digite o código: ${codigo}`)
            .setStyle(TextInputStyle.Short)
            .setRequired(true);

        const row = new ActionRowBuilder().addComponents(input);
        modal.addComponents(row);

        await interaction.showModal(modal);
    },
    codigos
};