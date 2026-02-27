const { SlashCommandBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('enviarcadastro')
        .setDescription('Envia o botão de cadastro'),

    async execute(interaction) {
        const button = new ButtonBuilder()
            .setCustomId('abrir_cadastro')
            .setLabel('Fazer Cadastro')
            .setEmoji('📝')
            .setStyle(ButtonStyle.Primary);

        const row = new ActionRowBuilder().addComponents(button);

        const embed = new EmbedBuilder()
            .setColor('#2B2D31')
            .setTitle('📋 Sistema de Cadastro')
            .setDescription('Bem-vindo! Clique no botão abaixo para iniciar seu cadastro.')
            .setThumbnail(interaction.guild.iconURL({ dynamic: true }))
            .setFooter({ text: `Servidor: ${interaction.guild.name}`, iconURL: interaction.guild.iconURL({ dynamic: true }) })
            .setTimestamp();

        await interaction.reply({ embeds: [embed], components: [row] });
    }
};