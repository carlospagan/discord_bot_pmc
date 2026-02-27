const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

module.exports = {
    id: 'cadastro',
    async execute(interaction, client) {
        const nome = interaction.fields.getTextInputValue('nome');
        const idUsuario = interaction.fields.getTextInputValue('id');

        client.cadastros.set(interaction.user.id, { nome, id: idUsuario, departamento: null });

        const row = new ActionRowBuilder().addComponents(
            new ButtonBuilder().setCustomId(`pmc_${interaction.user.id}`).setLabel('PMC').setStyle(ButtonStyle.Success).setEmoji('🟢'),
            new ButtonBuilder().setCustomId(`dpd_${interaction.user.id}`).setLabel('DPD').setStyle(ButtonStyle.Primary).setEmoji('🔵')
        );

        const embed = new EmbedBuilder()
            .setColor('#5865F2')
            .setTitle('🏢 Escolha seu departamento')
            .setDescription(`**Cadastro realizado!**\n\n👤 Nome: ${nome}\n🆔 ID: ${idUsuario}\n\nSelecione abaixo:`)
            .setTimestamp();

        await interaction.reply({ embeds: [embed], components: [row], ephemeral: true });
    }
};