const { ModalBuilder, TextInputBuilder, TextInputStyle, ActionRowBuilder } = require('discord.js');

module.exports = {
    id: 'abrir',
    async execute(interaction) {
        const modal = new ModalBuilder()
            .setCustomId(`cadastro_${interaction.user.id}`)
            .setTitle('Cadastro');

        const nomeInput = new TextInputBuilder()
            .setCustomId('nome')
            .setLabel('Digite seu Nome')
            .setStyle(TextInputStyle.Short)
            .setRequired(true);

        const idInput = new TextInputBuilder()
            .setCustomId('id')
            .setLabel('Digite seu ID')
            .setStyle(TextInputStyle.Short)
            .setRequired(true);

        modal.addComponents(
            new ActionRowBuilder().addComponents(nomeInput),
            new ActionRowBuilder().addComponents(idInput)
        );

        await interaction.showModal(modal);
    }
};