const { EmbedBuilder, PermissionsBitField } = require('discord.js');

function formatNickname(nome, id) {
    const MAX_LENGTH = 32;
    const partes = nome.trim().split(/\s+/);
    let nomeTratado = partes.length === 1 
        ? partes[0] 
        : `${partes[0]} ${partes[partes.length - 1]}`;

    let nickname = `Rec. ${nomeTratado} | ${id}`;

    if (nickname.length > MAX_LENGTH) {
        const sobra = MAX_LENGTH - (`Rec.  | ${id}`).length;
        nomeTratado = sobra > 0 ? nomeTratado.slice(0, sobra) : '';
        nickname = `Rec. ${nomeTratado} | ${id}`;
    }

    return nickname;
}

module.exports = {
    id: 'aprovar',
    async execute(interaction, client) {

        if (!interaction.member.permissions.has(PermissionsBitField.Flags.ManageRoles)) {
            return interaction.reply({ 
                content: '❌ Você não tem permissão.', 
                ephemeral: true 
            });
        }

        const userId = interaction.customId.split('_')[1];
        const aprovado = interaction.customId.startsWith('aprovar');

        const embed = interaction.message.embeds[0];
        if (!embed) {
            return interaction.reply({
                content: '❌ Não foi possível encontrar os dados do cadastro.',
                ephemeral: true
            });
        }

        const nome = embed.fields.find(f => f.name === 'Nome')?.value;
        const id = embed.fields.find(f => f.name === 'ID')?.value;
        const departamento = embed.fields.find(f => f.name === 'Departamento')?.value;

        if (!nome || !id) {
            return interaction.reply({
                content: '❌ Dados incompletos no embed.',
                ephemeral: true
            });
        }

        const user = await interaction.guild.members.fetch(userId).catch(() => null);
        if (!user) {
            return interaction.reply({
                content: '❌ Usuário não encontrado.',
                ephemeral: true
            });
        }

        if (aprovado && departamento) {

            let cargos = [];

            if (departamento === 'PMC') {
                const cargoPMC = interaction.guild.roles.cache.get(process.env.CARGO_PMC_ID);
                const cargoRecruta = interaction.guild.roles.cache.get(process.env.CARGO_RECRUTA_ID);
                if (cargoPMC) cargos.push(cargoPMC);
                if (cargoRecruta) cargos.push(cargoRecruta);
            }

            if (departamento === 'DPD') {
                const cargoDPD = interaction.guild.roles.cache.get(process.env.CARGO_DPD_ID);
                const cargoRecruit = interaction.guild.roles.cache.get(process.env.CARGO_RECRUIT_ID);
                if (cargoDPD) cargos.push(cargoDPD);
                if (cargoRecruit) cargos.push(cargoRecruit);
            }

            if (cargos.length > 0) {
                await user.roles.add(cargos).catch(console.error);
            }
        }

        if (aprovado) {
            try {
                await user.setNickname(formatNickname(nome, id));
            } catch (err) {
                console.error('Erro ao alterar apelido:', err);
            }
        }

        const embedFinal = new EmbedBuilder()
            .setColor(aprovado ? '#57F287' : '#ED4245')
            .setTitle(aprovado ? '✅ Cadastro Aprovado' : '❌ Cadastro Reprovado')
            .addFields(
                { name: 'Usuário', value: `<@${userId}>`, inline: true },
                { name: 'Nome', value: nome, inline: true },
                { name: 'ID', value: id, inline: true },
                { name: 'Departamento', value: departamento || 'Não informado', inline: true },
                { name: 'Aprovado/Reprovado por', value: `<@${interaction.user.id}>` }
            )
            .setFooter({ text: `ID do usuário: ${userId}` })
            .setTimestamp();

        const canalLog = interaction.guild.channels.cache.get(process.env.CANAL_LOG_ID);
        if (canalLog) {
            await canalLog.send({ embeds: [embedFinal] });
        }

        await interaction.update({
            content: `${aprovado ? '✅ Cadastro aprovado' : '❌ Cadastro reprovado'} para <@${userId}>!`,
            embeds: [],
            components: []
        });
    }
};