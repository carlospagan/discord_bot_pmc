const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('solicitar')
        .setDescription('Solicita um relatório de outro usuário')
        .addUserOption(option =>
            option.setName('usuario')
                .setDescription('Usuário para solicitar o relatório')
                .setRequired(true))
        .addStringOption(option =>
            option.setName('data')
                .setDescription('Data do relatório (DD/MM)')
                .setRequired(true))
        .addStringOption(option =>
            option.setName('inicio')
                .setDescription('Horário inicial do relatório (ex: 08:00)')
                .setRequired(true))
        .addStringOption(option =>
            option.setName('fim')
                .setDescription('Horário final do relatório (ex: 17:00)')
                .setRequired(true)),

    async execute(interaction, client) {
        const usuarioAlvo = interaction.options.getUser('usuario');
        const data = interaction.options.getString('data');
        const inicio = interaction.options.getString('inicio');
        const fim = interaction.options.getString('fim');
        const solicitante = interaction.user;

        const embedDM = new EmbedBuilder()
            .setColor('#FFA500')
            .setTitle('📄 Solicitação de Relatório')
            .setDescription(`Você recebeu uma solicitação de relatório.`)
            .addFields(
                { name: 'Solicitante', value: `${solicitante}`, inline: true },
                { name: 'Data', value: data, inline: true },
                { name: 'Horário Inicial', value: inicio, inline: true },
                { name: 'Horário Final', value: fim, inline: true }
            )
            .setFooter({ text: 'Solicitação enviada pelo bot' })
            .setTimestamp();

        try {
            await usuarioAlvo.send({ embeds: [embedDM] });
        } catch (err) {
            return interaction.reply({ content: `❌ Não foi possível enviar DM para ${usuarioAlvo.tag}.`, ephemeral: true });
        }

        const canalLogs = interaction.guild.channels.cache.get(process.env.CANAL_LOG_RELATORIO_ID);
        if (canalLogs) {
            const embedLog = new EmbedBuilder()
                .setColor('#00BFFF')
                .setTitle('📝 Relatório Solicitado')
                .addFields(
                    { name: 'Solicitante', value: `${solicitante}`, inline: true },
                    { name: 'Usuário Alvo', value: `${usuarioAlvo}`, inline: true },
                    { name: 'Data', value: data, inline: true },
                    { name: 'Horário Inicial', value: inicio, inline: true },
                    { name: 'Horário Final', value: fim, inline: true }
                )
                .setTimestamp();

            await canalLogs.send({ embeds: [embedLog] });
        }

        await interaction.reply({ content: `✅ Solicitação de relatório enviada para ${usuarioAlvo.tag}.`, ephemeral: true });
    }
};