const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

module.exports = {
    id: 'escolherDep',
    async execute(interaction, client) {
        if (!interaction.customId.endsWith(interaction.user.id))
            return interaction.reply({ content: '❌ Esse botão não é para você.', ephemeral: true });

        const escolha = interaction.customId.startsWith('pmc_') ? 'PMC' : 'DPD';
        const cadastro = client.cadastros.get(interaction.user.id);
        if (!cadastro)
            return interaction.reply({ content: '❌ Dados do cadastro não encontrados.', ephemeral: true });

        cadastro.departamento = escolha;
        client.cadastros.set(interaction.user.id, cadastro);

        const canalAprovacoes = interaction.guild.channels.cache.get(process.env.CANAL_APROVACAO_ID);
        if (!canalAprovacoes)
            return interaction.reply({ content: '❌ Canal de aprovações não encontrado.', ephemeral: true });

        const embed = new EmbedBuilder()
            .setColor('#F1C40F')
            .setTitle(`📋 Novo Cadastro para ${escolha}`)
            .addFields(
                { name: 'Usuário', value: `${interaction.user}`, inline: true },
                { name: 'Nome', value: cadastro.nome, inline: true },
                { name: 'ID', value: cadastro.id, inline: true },
                { name: 'Departamento', value: cadastro.departamento, inline: true }
            )
            .setTimestamp();

        const row = new ActionRowBuilder()
            .addComponents(
                new ButtonBuilder().setCustomId(`aprovar_${interaction.user.id}`).setLabel('Aprovar').setStyle(ButtonStyle.Success),
                new ButtonBuilder().setCustomId(`reprovar_${interaction.user.id}`).setLabel('Reprovar').setStyle(ButtonStyle.Danger)
            );

        await canalAprovacoes.send({ embeds: [embed], components: [row] });

        await interaction.update({ content: `✅ Cadastro para **${escolha}** enviado para aprovação!`, embeds: [], components: [] });
    }
};