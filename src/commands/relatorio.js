const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('relatorio')
        .setDescription('Envia o relatório solicitado')
        .addUserOption(option =>
            option.setName('solicitante')
                .setDescription('Usuário que solicitou o relatório')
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
                .setRequired(true))
        .addStringOption(option =>
            option.setName('conteudo')
                .setDescription('Conteúdo do relatório')
                .setRequired(false)),

    async execute(interaction, client) {
        const solicitante = interaction.options.getUser('solicitante');
        const data = interaction.options.getString('data');
        const inicio = interaction.options.getString('inicio');
        const fim = interaction.options.getString('fim');
        const conteudo = interaction.options.getString('conteudo') || '_Sem conteúdo informado_';
        const autor = interaction.user;

        const embedReport = new EmbedBuilder()
            .setColor('#00FF7F')
            .setTitle('📑 Relatório Enviado')
            .addFields(
                { name: 'Autor do Relatório', value: `${autor}`, inline: true },
                { name: 'Solicitante', value: `${solicitante}`, inline: true },
                { name: 'Data', value: data, inline: true },
                { name: 'Horário Inicial', value: inicio, inline: true },
                { name: 'Horário Final', value: fim, inline: true },
                { name: 'Conteúdo', value: conteudo }
            )
            .setFooter({ text: 'Relatório enviado pelo bot' })
            .setTimestamp();

        const embedReportSolicitante = new EmbedBuilder()
            .setColor('#00FF7F')
            .setTitle('📑 Relatório Enviado')
            .addFields(
                { name: 'Autor do Relatório', value: `${autor}`, inline: true },
                { name: 'Solicitante', value: `${solicitante}`, inline: true },
                { name: 'Data', value: data, inline: true },
                { name: 'Horário Inicial', value: inicio, inline: true },
                { name: 'Horário Final', value: fim, inline: true },
            )
            .setFooter({ text: 'Relatório enviado pelo bot' })
            .setTimestamp();

        const canalLogs = interaction.guild.channels.cache.get(process.env.CANAL_LOG_RELATORIO_ID);
        if (canalLogs) {
            await canalLogs.send({ embeds: [embedReport] });
        }

        try {
            await solicitante.send({ embeds: [embedReportSolicitante] });
        } catch (err) {
            console.log(`Não foi possível enviar DM para ${solicitante.tag}.`);
        }

        await interaction.reply({ content: '✅ Relatório enviado com sucesso.', ephemeral: true });
    }
};
